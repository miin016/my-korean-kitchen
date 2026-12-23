import { useCallback, useEffect, useRef, useState } from 'react';

// 마이크 녹음(MediaRecorder API)과 다시 듣기 기능입니다.
// 녹음한 소리는 이 브라우저 안에만 있고, 어디로도 전송되지 않습니다.

export type RecorderStatus = 'idle' | 'requesting' | 'recording' | 'recorded';

const MESSAGES = {
  insecure: 'Recording only works on a secure page (https) or on localhost.',
  unsupported:
    'This browser cannot record audio. Please open this page in Chrome, Edge or Safari.',
  denied:
    'Microphone access is blocked. Please allow the microphone in your browser settings, then try again.',
  noMicrophone: 'No microphone was found. Please connect one and try again.',
  busy: 'The microphone is being used by another app. Please close it and try again.',
  recordFailed: 'The recording did not work. Please try again.',
  playFailed: 'The recording could not be played. Please record again.',
};

function microphoneErrorMessage(error: unknown) {
  const name = error instanceof DOMException ? error.name : '';
  if (name === 'NotAllowedError' || name === 'SecurityError') return MESSAGES.denied;
  if (name === 'NotFoundError') return MESSAGES.noMicrophone;
  if (name === 'NotReadableError') return MESSAGES.busy;
  return MESSAGES.recordFailed;
}

function stopMicrophone(stream: MediaStream | null) {
  stream?.getTracks().forEach((track) => track.stop());
}

export function useRecorder() {
  const [status, setStatus] = useState<RecorderStatus>('idle');
  const [isPlaying, setIsPlaying] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const recorder = useRef<MediaRecorder | null>(null);
  const stream = useRef<MediaStream | null>(null);
  const audio = useRef<HTMLAudioElement | null>(null);
  const audioUrl = useRef<string | null>(null);
  // 녹음할 때마다 번호를 올려, 이전 녹음에서 늦게 도착한 신호를 무시합니다.
  const runId = useRef(0);

  const stopPlayback = useCallback(() => {
    audio.current?.pause();
    audio.current = null;
    setIsPlaying(false);
  }, []);

  /** 진행 중인 녹음과 이전 녹음을 모두 정리합니다. */
  const clear = useCallback(() => {
    runId.current += 1;
    if (recorder.current?.state === 'recording') recorder.current.stop();
    recorder.current = null;
    stopMicrophone(stream.current);
    stream.current = null;
    stopPlayback();
    if (audioUrl.current) URL.revokeObjectURL(audioUrl.current);
    audioUrl.current = null;
  }, [stopPlayback]);

  const start = useCallback(async () => {
    clear();
    setError(null);
    setStatus('idle');

    if (!window.isSecureContext) {
      setError(MESSAGES.insecure);
      return;
    }
    if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === 'undefined') {
      setError(MESSAGES.unsupported);
      return;
    }

    const run = runId.current;
    const isCurrent = () => run === runId.current;
    const fail = (message: string) => {
      clear();
      setStatus('idle');
      setError(message);
    };

    setStatus('requesting');
    try {
      const microphone = await navigator.mediaDevices.getUserMedia({ audio: true });
      // 권한을 묻는 사이 다른 화면으로 옮겼다면 마이크를 바로 끕니다.
      if (!isCurrent()) {
        stopMicrophone(microphone);
        return;
      }
      stream.current = microphone;

      const chunks: Blob[] = [];
      const next = new MediaRecorder(microphone);
      next.ondataavailable = (event) => {
        if (event.data.size > 0) chunks.push(event.data);
      };
      next.onerror = () => {
        if (isCurrent()) fail(MESSAGES.recordFailed);
      };
      next.onstop = () => {
        if (!isCurrent()) return;
        stopMicrophone(stream.current);
        stream.current = null;
        if (chunks.length === 0) {
          fail(MESSAGES.recordFailed);
          return;
        }
        audioUrl.current = URL.createObjectURL(new Blob(chunks, { type: next.mimeType }));
        setStatus('recorded');
      };

      recorder.current = next;
      next.start();
      setStatus('recording');
    } catch (cause) {
      if (isCurrent()) fail(microphoneErrorMessage(cause));
    }
  }, [clear]);

  const stop = useCallback(() => {
    if (recorder.current?.state === 'recording') recorder.current.stop();
  }, []);

  const play = useCallback(async () => {
    if (!audioUrl.current) return;
    stopPlayback();
    setError(null);

    const player = new Audio(audioUrl.current);
    const isCurrent = () => audio.current === player;
    const failPlayback = () => {
      if (!isCurrent()) return;
      stopPlayback();
      setError(MESSAGES.playFailed);
    };
    player.onended = () => {
      if (isCurrent()) stopPlayback();
    };
    player.onerror = failPlayback;
    audio.current = player;
    setIsPlaying(true);
    try {
      await player.play();
    } catch {
      failPlayback();
    }
  }, [stopPlayback]);

  // 화면을 떠날 때 마이크와 재생을 정리합니다.
  useEffect(() => clear, [clear]);

  return { status, isPlaying, error, start, stop, play, stopPlayback };
}
