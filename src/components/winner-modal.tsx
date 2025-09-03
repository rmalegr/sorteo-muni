
'use client';

import { useEffect, useMemo } from 'react';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import type { GenerateCelebrationOutput } from '@/ai/flows/generative-celebration';
import { Award } from 'lucide-react';

interface WinnerModalProps {
  isOpen: boolean;
  onClose: () => void;
  winnerName: string;
  celebrationData: GenerateCelebrationOutput;
}

const ConfettiPiece = ({ id, style }: { id: number, style: React.CSSProperties }) => (
    <div key={id} className="absolute h-3 w-2 top-[-20px]" style={style} />
);

const WinnerModal = ({ isOpen, onClose, winnerName, celebrationData }: WinnerModalProps) => {
  useEffect(() => {
    if (isOpen && celebrationData.audioUri) {
      const audioInstance = new Audio(celebrationData.audioUri);
      audioInstance.play().catch(e => console.error("Audio playback failed:", e));

      return () => {
        audioInstance.pause();
        audioInstance.currentTime = 0;
      };
    }
  }, [isOpen, celebrationData.audioUri]);

  const confettiPieces = useMemo(() => {
      if (!isOpen) return [];
      const pieces = [];
      const colors = ['#D6007A', '#00D6A2', '#FFD700', '#FFFFFF'];
      for (let i = 0; i < 150; i++) {
          pieces.push({
              id: i,
              style: {
                  left: `${Math.random() * 100}%`,
                  backgroundColor: colors[Math.floor(Math.random() * colors.length)],
                  transform: `rotate(${Math.random() * 360}deg)`,
                  animation: `fall ${Math.random() * 3 + 4}s ${Math.random() * 2}s linear infinite`,
                  opacity: Math.random() * 0.5 + 0.5,
              }
          });
      }
      return pieces;
  }, [isOpen]);

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md w-full p-0 border-none bg-transparent shadow-none overflow-hidden" onInteractOutside={(e) => e.preventDefault()}>
        <style>
          {`
            @keyframes fall {
              to {
                transform: translateY(100vh) rotate(720deg);
                opacity: 0;
              }
            }
            @keyframes spotlight {
              0% { transform: scale(0) rotate(-20deg); opacity: 0; }
              100% { transform: scale(1) rotate(0deg); opacity: 1; }
            }
          `}
        </style>
        <div className="relative flex flex-col items-center justify-center p-10 bg-card/80 backdrop-blur-sm rounded-2xl overflow-hidden aspect-square">
            {confettiPieces.map(p => <ConfettiPiece key={p.id} {...p} />)}
            
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/30 via-transparent to-accent/30 opacity-50"></div>
            <div 
                className="absolute top-1/2 left-1/2 w-[300%] h-[300%] bg-[radial-gradient(ellipse_at_center,_rgba(255,215,0,0.4)_0%,_rgba(255,255,255,0)_60%)] -translate-x-1/2 -translate-y-1/2 animate-[spotlight_1s_ease-out_forwards]"
                style={{ animationDelay: '0.5s' }}
            ></div>

            <div className="z-10 text-center flex flex-col items-center">
                <Award className="h-20 w-20 text-primary animate-pulse" style={{ animationDuration: '2s' }} />
                <h2 className="text-2xl font-bold text-muted-foreground mt-4">¡Felicidades!</h2>
                <h1 className="text-5xl font-black text-primary my-2 break-words">{winnerName}</h1>
                <p className="text-lg font-semibold text-foreground">¡Eres el ganador!</p>
                <p className="text-sm text-muted-foreground mt-4 italic max-w-xs">{celebrationData.animationPrompt}</p>
                <Button onClick={onClose} className="mt-8">
                    Cerrar
                </Button>
            </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default WinnerModal;
