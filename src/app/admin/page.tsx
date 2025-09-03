
'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { RotateCcw } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function AdminPage() {
  const router = useRouter();

  const handleReset = () => {
    // Redirige a la página de inicio para reiniciar
    router.push('/');
    setTimeout(() => {
        window.location.reload();
    }, 100);
  };

  return (
    <main className="container mx-auto flex min-h-screen flex-col items-center justify-center p-4 sm:p-8">
      <div className="w-full max-w-md space-y-8">
        <header className="text-center">
          <h1 className="text-4xl font-bold tracking-tight">Panel de Administración</h1>
          <p className="mt-2 text-muted-foreground">
            Gestiona las opciones del sorteo.
          </p>
        </header>
        <Card>
          <CardHeader>
            <CardTitle>Reiniciar Sorteo</CardTitle>
            <CardDescription>
              Esto eliminará la lista actual de participantes y te permitirá comenzar un nuevo sorteo desde cero.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button onClick={handleReset} variant="destructive" className="w-full">
              <RotateCcw className="mr-2" />
              Reiniciar ahora
            </Button>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
