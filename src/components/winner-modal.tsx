
'use client';

import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Award, PartyPopper } from 'lucide-react';
import { useState, useEffect } from 'react';

interface WinnerModalProps {
  isOpen: boolean;
  onClose: () => void;
  winnerName: string;
}

interface ConfettiPieceData {
  id: number;
  style: React.CSSProperties;
}

const ConfettiPiece = ({ id, style }: ConfettiPieceData) => (
  <div
    key={id}
    className="absolute h-2 w-1.5 top-[-20px] bg-yellow-400"
    style={style}
  />
);

const WinnerModal = ({ isOpen, onClose, winnerName }: WinnerModalProps) => {
  const [confettiPieces, setConfettiPieces] = useState<ConfettiPieceData[]>([]);

  useEffect(() => {
    let timeoutId: NodeJS.Timeout;
    if (isOpen) {
      const pieces: ConfettiPieceData[] = Array.from({ length: 100 }).map((_, i) => {
        const colors = ['#007BFF', '#28A745', '#FFD700', '#FFFFFF'];
        return {
          id: i,
          style: {
            left: `${Math.random() * 100}%`,
            backgroundColor: colors[Math.floor(Math.random() * colors.length)],
            transform: `rotate(${Math.random() * 360}deg)`,
            transition: `transform 5s linear, opacity 5s linear`,
            transformOrigin: 'top center',
            opacity: 1,
          },
        };
      });
      setConfettiPieces(pieces);

      // We need a short delay to allow React to render the initial state
      // before we apply the 'falling' state.
      timeoutId = setTimeout(() => {
        setConfettiPieces(currentPieces => currentPieces.map(p => ({
          ...p,
          style: {
            ...p.style,
            transform: `translateY(80vh) rotate(${Math.random() * 360 + 720}deg)`,
            opacity: 0,
          }
        })));
      }, 100);

    } else {
      setConfettiPieces([]);
    }

    return () => {
      clearTimeout(timeoutId);
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-sm w-full overflow-hidden" onInteractOutside={onClose}>
        <div className="absolute inset-0 pointer-events-none">
          {confettiPieces.map((p) => (
            <ConfettiPiece key={p.id} {...p} />
          ))}
        </div>
        <DialogHeader>
          <div className="flex flex-col items-center text-center gap-4 pt-8">
            <Award className="h-16 w-16 text-primary" />
            <DialogTitle className="text-2xl font-bold">¡Felicidades!</DialogTitle>
          </div>
        </DialogHeader>
        <div className="text-center py-4">
          <p className="text-4xl font-black text-primary break-words">{winnerName}</p>
          <p className="text-md text-muted-foreground mt-2">¡Has ganado el sorteo!</p>
        </div>
        <DialogFooter>
          <Button onClick={onClose} className="w-full">
            <PartyPopper className="mr-2" />
            Genial
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default WinnerModal;
