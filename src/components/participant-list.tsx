import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Button } from './ui/button';
import { RotateCcw } from 'lucide-react';

interface ParticipantListProps {
  participants: string[];
  onReset: () => void;
}

export default function ParticipantList({ participants, onReset }: ParticipantListProps) {
  return (
    <>
      <div className="flex justify-end mb-4">
        <Button onClick={onReset} variant="outline" size="sm">
          <RotateCcw className="mr-2 h-4 w-4" />
          Reiniciar
        </Button>
      </div>
      <ScrollArea className="h-64 w-full rounded-md border p-4">
        <div className="space-y-4">
          {participants.map((participant, index) => (
            <div key={index} className="flex items-center gap-4">
              <Avatar>
                <AvatarFallback>{participant.charAt(0).toUpperCase()}</AvatarFallback>
              </Avatar>
              <p className="font-medium">{participant}</p>
            </div>
          ))}
        </div>
      </ScrollArea>
    </>
  );
}
