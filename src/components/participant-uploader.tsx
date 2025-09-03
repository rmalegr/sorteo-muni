
'use client';

import { useRef, useState, type ChangeEvent, type DragEvent } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { UploadCloud } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ParticipantUploaderProps {
  onParticipantsLoad: (participants: string[]) => void;
}

export default function ParticipantUploader({ onParticipantsLoad }: ParticipantUploaderProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();
  const [isDragging, setIsDragging] = useState(false);

  const processFile = (file: File) => {
    if (file.type !== 'text/csv') {
      toast({
        variant: 'destructive',
        title: 'Archivo no válido',
        description: 'Por favor, selecciona un archivo .csv',
      });
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const text = e.target?.result as string;
      const participants = text
        .split(/[\n,]+/)
        .map((p) => p.trim())
        .filter(Boolean);

      if (participants.length === 0) {
        toast({
          variant: 'destructive',
          title: 'Archivo vacío',
          description: 'El archivo CSV no contiene participantes.',
        });
        return;
      }
      onParticipantsLoad(participants);
    };
    reader.onerror = () => {
      toast({
        variant: 'destructive',
        title: 'Error al leer el archivo',
        description: 'No se pudo procesar el archivo CSV.',
      });
    };
    reader.readAsText(file);
  };

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      processFile(file);
    }
  };

  const handleButtonClick = () => {
    fileInputRef.current?.click();
  };

  const handleDragEnter = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    const file = e.dataTransfer.files?.[0];
    if (file) {
      processFile(file);
    }
  };

  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center space-y-4 rounded-lg border-2 border-dashed border-border p-8 text-center transition-colors duration-200",
        isDragging && "border-primary bg-primary/10"
      )}
      onDragEnter={handleDragEnter}
      onDragLeave={handleDragLeave}
      onDragOver={handleDragOver}
      onDrop={handleDrop}
    >
      <div className={cn("text-muted-foreground transition-colors", isDragging && "text-primary")}>
        <UploadCloud className="mx-auto h-12 w-12" />
      </div>
      <p className="text-muted-foreground">
        {isDragging ? 'Suelta el archivo aquí' : 'Arrastra y suelta tu archivo CSV aquí, o haz clic para seleccionarlo.'}
      </p>
      <p className="text-xs text-muted-foreground">
        El archivo debe contener una lista de nombres, separados por comas o saltos de línea.
      </p>
      <Button onClick={handleButtonClick} variant="outline">
        Seleccionar Archivo
      </Button>
      <Input
        ref={fileInputRef}
        type="file"
        accept=".csv"
        className="hidden"
        onChange={handleFileChange}
      />
    </div>
  );
}
