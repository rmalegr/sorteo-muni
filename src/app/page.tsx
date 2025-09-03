
'use client';

import { useState, useEffect } from 'react';
import type { CelebrationData } from '@/lib/types';
import ParticipantUploader from '@/components/participant-uploader';
import ParticipantList from '@/components/participant-list';
import WinnerModal from '@/components/winner-modal';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { Loader2, PartyPopper, Users, RotateCcw } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

const defaultParticipants = [
  'Ana García',
  'Carlos Rodríguez',
  'Sofía Martínez',
  'Luis Hernández',
  'Valentina González',
  'Javier Pérez',
  'Camila Gómez',
  'Mateo Díaz',
  'Isabella López',
  'Daniela Sánchez'
];

export default function Home() {
  const [participants, setParticipants] = useState<string[]>(defaultParticipants);
  const [winner, setWinner] = useState<string | null>(null);
  const [celebrationData, setCelebrationData] = useState<CelebrationData | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [audio, setAudio] = useState<HTMLAudioElement | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    // Pre-cargar el audio
    const audioInstance = new Audio('/celebration.mp3');
    audioInstance.preload = 'auto';
    setAudio(audioInstance);
  }, []);

  const handleParticipantsLoad = (newParticipants: string[]) => {
    setParticipants(newParticipants);
    toast({
      title: '¡Lista cargada!',
      description: `Se han cargado ${newParticipants.length} participantes.`,
    });
  };

  const handleDraw = async () => {
    if (participants.length < 2) {
      toast({
        variant: 'destructive',
        title: 'No hay suficientes participantes',
        description: 'Necesitas al menos 2 participantes para realizar un sorteo.',
      });
      return;
    }

    setIsLoading(true);
    // Simular una pequeña demora para una mejor experiencia de usuario
    await new Promise(resolve => setTimeout(resolve, 500));

    try {
      const winnerName = participants[Math.floor(Math.random() * participants.length)];
      setWinner(winnerName);

      setCelebrationData({
        animationPrompt: '¡Una explosión de confeti y celebración para el ganador!',
      });
      
      if (audio) {
        audio.currentTime = 0;
        audio.play().catch(e => console.error("Audio playback failed:", e));
      }

    } catch (error) {
      console.error('Error during draw:', error);
      toast({
        variant: 'destructive',
        title: 'Error en el sorteo',
        description: 'Ocurrió un error al seleccionar al ganador. Por favor, inténtalo de nuevo.',
      });
      setWinner(null);
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setParticipants([]);
    setWinner(null);
    setCelebrationData(null);
    toast({
      title: 'Sorteo reiniciado',
      description: 'Carga una nueva lista de participantes.',
    });
  };

  const handleModalClose = () => {
    setWinner(null);
    setCelebrationData(null);
    if (audio) {
      audio.pause();
      audio.currentTime = 0;
    }
  };

  return (
    <>
      <main className="container mx-auto flex min-h-screen flex-col items-center justify-center p-4 sm:p-8">
        <div className="w-full max-w-2xl space-y-8">
          <header className="text-center">
            <h1 className="flex items-center justify-center gap-3 text-4xl font-black tracking-tight sm:text-5xl md:text-6xl font-headline bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">
              <PartyPopper className="h-10 w-10 sm:h-12 sm:w-12 text-primary" />
              Sorteo Rápido
            </h1>
            <p className="mt-4 text-lg text-muted-foreground">
              Importa un CSV, presiona el botón y descubre al ganador con una celebración espectacular.
            </p>
          </header>

          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users />
                Participantes
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {participants.length === 0 ? (
                <ParticipantUploader onParticipantsLoad={handleParticipantsLoad} />
              ) : (
                <ParticipantList participants={participants} />
              )}
            </CardContent>
          </Card>

          <div className="flex flex-col sm:flex-row gap-4">
            <Button
              onClick={handleDraw}
              disabled={isLoading || participants.length < 2}
              className="w-full text-lg font-bold py-6"
              size="lg"
            >
              {isLoading ? (
                <Loader2 className="animate-spin" />
              ) : (
                <>
                  <PartyPopper className="mr-2" />
                  Realizar Sorteo
                </>
              )}
            </Button>
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    onClick={handleReset}
                    variant="outline"
                    className="w-full sm:w-auto"
                    size="lg"
                    aria-label="Reiniciar sorteo"
                  >
                    <RotateCcw />
                    <span className="sm:hidden ml-2">Reiniciar</span>
                  </Button>
                </TooltipTrigger>
                <TooltipContent>
                  <p>Reiniciar sorteo</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </div>
        </div>
      </main>
      {winner && celebrationData && (
        <WinnerModal
          isOpen={!!winner}
          onClose={handleModalClose}
          winnerName={winner}
          celebrationData={celebrationData}
        />
      )}
    </>
  );
}
