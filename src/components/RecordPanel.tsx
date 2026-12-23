import { Mic, Play, RotateCcw, Square } from 'lucide-react';
import type { useRecorder } from '../hooks/useRecorder';
import { Button } from './Button';
import { Notice } from './Notice';

type Props = { recorder: ReturnType<typeof useRecorder>; onStart: () => void; onPlay: () => void };

/** 따라 말하기: 녹음 시작 → 정지 → 다시 듣기 */
export function RecordPanel({ recorder, onStart, onPlay }: Props) {
  const { status, isPlaying, error, stop } = recorder;

  return (
    <section aria-labelledby="record-title" className="rounded-2xl border border-line bg-white p-4">
      <h2 id="record-title" className="text-lg font-bold">
        Now you say it
      </h2>
      <p aria-live="polite" className="mb-3 text-ink-soft">
        {status === 'recording'
          ? 'Recording… Say the sentence, then press stop.'
          : status === 'requesting'
            ? 'Please allow the microphone.'
            : status === 'recorded'
              ? 'Compare your voice with the Korean audio.'
              : 'Your recording stays on this device.'}
      </p>

      {status === 'recording' ? (
        <Button variant="accent" onClick={stop} className="w-full">
          <Square aria-hidden className="size-5 animate-pulse fill-current" />
          Stop recording
        </Button>
      ) : status === 'recorded' ? (
        <div className="grid gap-2.5 sm:grid-cols-2">
          <Button onClick={onPlay} className="px-3">
            <Play aria-hidden className={`size-5 fill-current ${isPlaying ? 'animate-pulse' : ''}`} />
            {isPlaying ? 'Playing…' : 'Play my recording'}
          </Button>
          <Button variant="outline" onClick={onStart} className="px-3">
            <RotateCcw aria-hidden className="size-5" />
            Record again
          </Button>
        </div>
      ) : (
        <Button
          variant="outline"
          onClick={onStart}
          disabled={status === 'requesting'}
          className="w-full"
        >
          <Mic aria-hidden className="size-6" />
          Start recording
        </Button>
      )}

      {error && (
        <div className="mt-3">
          <Notice message={error} />
        </div>
      )}
    </section>
  );
}
