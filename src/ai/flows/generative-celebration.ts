'use server';

/**
 * @fileOverview Uses GenAI to create dynamic and exciting animations and sound effects for the winner reveal.
 *
 * - generateCelebration - A function that generates celebratory content (animation prompts and sound descriptions).
 * - GenerateCelebrationInput - The input type for the generateCelebration function.
 * - GenerateCelebrationOutput - The return type for the generateCelebration function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'zod';
import wav from 'wav';

const GenerateCelebrationInputSchema = z.object({
  winnerName: z.string().describe('The name of the winner.'),
});
export type GenerateCelebrationInput = z.infer<typeof GenerateCelebrationInputSchema>;

const GenerateCelebrationOutputSchema = z.object({
  animationPrompt: z.string().describe('A prompt for generating a celebratory animation.'),
  soundDescription: z.string().describe('A description of celebratory sound effects.'),
  audioUri: z.string().describe('The audio data uri for the celebratory sound.'),
});
export type GenerateCelebrationOutput = z.infer<typeof GenerateCelebrationOutputSchema>;

export async function generateCelebration(
  input: GenerateCelebrationInput
): Promise<GenerateCelebrationOutput> {
  return generateCelebrationFlow(input);
}

const celebrationPrompt = ai.definePrompt({
  name: 'celebrationPrompt',
  input: {schema: GenerateCelebrationInputSchema},
  output: {schema: z.object({
    animationPrompt: z.string().describe('A prompt for generating a celebratory animation.'),
    soundDescription: z.string().describe('A description of celebratory sound effects.'),
  })},
  prompt: `Based on the winner's name: {{{winnerName}}}, generate a creative and exciting animation prompt and a description for celebratory sound effects.  The winner is very lucky.

Animation Prompt: Describe an animation filled with confetti, vibrant colors, and dynamic movements to celebrate the winner.
Sound Description: Describe sound effects including cheerful music, applause, and celebratory sounds like trumpets or fanfares.`,
});

const generateCelebrationFlow = ai.defineFlow(
  {
    name: 'generateCelebrationFlow',
    inputSchema: GenerateCelebrationInputSchema,
    outputSchema: GenerateCelebrationOutputSchema,
  },
  async input => {
    const {output} = await celebrationPrompt(input);

    // Generate the audio using TTS model
    const audioQuery = `Generate a short burst of celebratory fanfare sounds and applause described as ${output?.soundDescription}.`;
    const {media} = await ai.generate({
      model: 'googleai/gemini-2.5-flash-preview-tts',
      config: {
        responseModalities: ['AUDIO'],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: {voiceName: 'Algenib'},
          },
        },
      },
      prompt: audioQuery,
    });

    if (!media) {
      throw new Error('No media returned from TTS model');
    }

    const audioBuffer = Buffer.from(
      media.url.substring(media.url.indexOf(',') + 1),
      'base64'
    );
    const audioUri = 'data:audio/wav;base64,' + (await toWav(audioBuffer));

    return {animationPrompt: output!.animationPrompt, soundDescription: output!.soundDescription, audioUri};
  }
);

async function toWav(
  pcmData: Buffer,
  channels = 1,
  rate = 24000,
  sampleWidth = 2
): Promise<string> {
  return new Promise((resolve, reject) => {
    const writer = new wav.Writer({
      channels,
      sampleRate: rate,
      bitDepth: sampleWidth * 8,
    });

    const bufs: any[] = [];
    writer.on('error', reject);
    writer.on('data', function (d) {
      bufs.push(d);
    });
    writer.on('end', function () {
      resolve(Buffer.concat(bufs).toString('base64'));
    });

    writer.write(pcmData);
    writer.end();
  });
}
