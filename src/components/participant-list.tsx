import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Button } from './ui/button';
import { RotateCcw } from 'lucide-react';

interface ParticipantListProps {
  participants: string[];
}

export default function ParticipantList({ participants }: ParticipantListProps) {
  return (
    <>
      <ScrollArea className="h-72 w-full rounded-md border p-4">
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
