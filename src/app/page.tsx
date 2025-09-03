
'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import type { CelebrationData } from '@/lib/types';
import ParticipantUploader from '@/components/participant-uploader';
import ParticipantList from '@/components/participant-list';
import WinnerModal from '@/components/winner-modal';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { Loader2, PartyPopper, Users, LogOut } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Image from 'next/image';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"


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

function RafflePage() {
  const [participants, setParticipants] = useState<string[]>([]);
  const [winner, setWinner] = useState<string | null>(null);
  const [celebrationData, setCelebrationData] = useState<CelebrationData | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [audio, setAudio] = useState<HTMLAudioElement | null>(null);
  const { toast } = useToast();
  const searchParams = useSearchParams();
  const router = useRouter();

  useEffect(() => {
    // Pre-cargar el audio
    const audioInstance = new Audio('/celebration.mp3');
    audioInstance.preload = 'auto';
    setAudio(audioInstance);

    const reset = searchParams.get('reset');
    if (reset === 'true') {
      handleReset(false); // No mostrar toast en el reinicio desde URL
      // Limpiar el parámetro de la URL
      router.replace('/');
    } else {
       setParticipants(defaultParticipants);
    }
  }, [searchParams, router]);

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

  const handleReset = (showToast = true) => {
    setParticipants([]);
    setWinner(null);
    setCelebrationData(null);
    if (showToast) {
      toast({
        title: 'Sorteo reiniciado',
        description: 'Carga una nueva lista de participantes.',
      });
    }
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
      <div className="absolute top-4 right-4">
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button variant="ghost" size="icon">
              <LogOut className="h-6 w-6" />
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>¿Estás seguro?</AlertDialogTitle>
              <AlertDialogDescription>
                Gracias por participar en el sorteo.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancelar</AlertDialogCancel>
              <AlertDialogAction onClick={() => window.location.href = 'https://posadas.gov.ar'}>
                Continuar
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
      <main className="container mx-auto flex min-h-screen flex-col items-center justify-center p-4 sm:p-8">
        <div className="w-full max-w-2xl space-y-8">
          <header className="w-full text-left">
             <div className="flex items-center gap-4 mb-4">
                <Image
                  src="/logo-muni.png"
                  alt="Sorteo Rápido Logo"
                  width={128}
                  height={128}
                  className="rounded-full"
                  data-ai-hint="logo prize"
                />
                <div>
                   <h1 className="text-4xl font-black tracking-tight sm:text-5xl md:text-6xl font-headline bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">
                    Sorteo Rápido
                   </h1>
                </div>
              </div>
            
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
                <ParticipantList participants={participants} onReset={handleReset} />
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

export default function Home() {
  return (
    <Suspense fallback={<div>Cargando...</div>}>
      <RafflePage />
    </Suspense>
  );
}
