import { Volume2 } from 'lucide-react';
import { Button } from './Button';

type Props = {
  sentence: string;
  isSpeaking: boolean;
  onListen: () => void;
  disabled?: boolean;
  className?: string;
};

export function ListenButton({ sentence, isSpeaking, onListen, disabled, className }: Props) {
  return (
    <Button
      variant="accent"
      onClick={onListen}
      disabled={disabled}
      className={className}
      aria-label={`Listen: ${sentence}`}
    >
      <Volume2 aria-hidden className={`size-6 ${isSpeaking ? 'animate-pulse' : ''}`} />
      {isSpeaking ? 'Playing…' : 'Listen'}
    </Button>
  );
}
