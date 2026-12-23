import { useCallback, useEffect, useRef, useState } from 'react';

// 한국어 문장을 브라우저의 음성(Web Speech API)으로 읽어 주는 기능입니다.

const MESSAGES = {
  unsupported:
    'This browser cannot read text aloud. Please open this page in Chrome, Edge or Safari.',
  noKoreanVoice:
    'No Korean voice was found on this device. Add a Korean voice in your device settings, or try Chrome or Edge.',
  failed: 'The audio could not be played. Please try again, or open this page in Chrome, Edge or Safari.',
};

const START_TIMEOUT_MS = 6000;
// 시작 신호 없이 이보다 빨리 끝나면, 소리가 나지 않은 것으로 봅니다.
const SILENT_END_MS = 300;

function isKorean(voice: SpeechSynthesisVoice) {
  return voice.lang.toLowerCase().startsWith('ko');
}

/** 음성 목록은 늦게 준비될 수 있어서, 비어 있으면 최대 1초 기다립니다. */
function waitForVoices(): Promise<SpeechSynthesisVoice[]> {
  const synth = window.speechSynthesis;
  return new Promise((resolve) => {
    const finish = () => {
      window.clearTimeout(timer);
      synth.removeEventListener('voiceschanged', finish);
      resolve(synth.getVoices());
    };
    const timer = window.setTimeout(finish, 1000);
    synth.addEventListener('voiceschanged', finish);
  });
}

export function useSpeech() {
  const [speakingText, setSpeakingText] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  // 재생할 때마다 번호를 올려, 이전 재생에서 늦게 도착한 신호를 무시합니다.
  const runId = useRef(0);
  const startTimer = useRef<number | undefined>(undefined);
  // 일부 브라우저는 읽는 도중 이 객체를 지워 버리므로 붙잡아 둡니다.
  const utterance = useRef<SpeechSynthesisUtterance | null>(null);

  const stop = useCallback(() => {
    runId.current += 1;
    window.clearTimeout(startTimer.current);
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    setSpeakingText(null);
  }, []);

  const speak = useCallback(
    async (text: string) => {
      stop();
      setError(null);

      if (!('speechSynthesis' in window)) {
        setError(MESSAGES.unsupported);
        return;
      }

      const run = runId.current;
      const synth = window.speechSynthesis;
      const isCurrent = () => run === runId.current;
      const fail = (message: string) => {
        stop();
        setError(message);
      };

      setSpeakingText(text);

      let voices = synth.getVoices();
      if (voices.length === 0) {
        voices = await waitForVoices();
        if (!isCurrent()) return;
      }

      const koreanVoice = voices.find(isKorean);
      if (voices.length > 0 && !koreanVoice) {
        fail(MESSAGES.noKoreanVoice);
        return;
      }

      const next = new SpeechSynthesisUtterance(text);
      next.lang = 'ko-KR';
      next.rate = 0.85; // 초보자를 위해 조금 천천히 읽습니다.
      if (koreanVoice) next.voice = koreanVoice;

      let hasStarted = false;
      let requestedAt = 0;
      next.onstart = () => {
        hasStarted = true;
        if (isCurrent()) window.clearTimeout(startTimer.current);
      };
      next.onend = () => {
        if (!isCurrent()) return;
        const wasSilent = !hasStarted && performance.now() - requestedAt < SILENT_END_MS;
        if (wasSilent) fail(MESSAGES.failed);
        else stop();
      };
      next.onerror = (event) => {
        if (!isCurrent()) return;
        const noVoice =
          event.error === 'language-unavailable' || event.error === 'voice-unavailable';
        fail(noVoice ? MESSAGES.noKoreanVoice : MESSAGES.failed);
      };

      utterance.current = next;
      startTimer.current = window.setTimeout(() => {
        if (isCurrent()) fail(koreanVoice ? MESSAGES.failed : MESSAGES.noKoreanVoice);
      }, START_TIMEOUT_MS);
      requestedAt = performance.now();
      synth.speak(next);
    },
    [stop],
  );

  useEffect(() => {
    // 음성 목록을 미리 불러 두고, 화면을 떠날 때는 재생을 멈춥니다.
    if ('speechSynthesis' in window) window.speechSynthesis.getVoices();
    return stop;
  }, [stop]);

  return { speakingText, error, speak, stop };
}
