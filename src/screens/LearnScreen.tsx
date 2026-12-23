import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Button } from '../components/Button';
import { DishProgress } from '../components/DishProgress';
import { LessonHeader } from '../components/LessonHeader';
import { ListenButton } from '../components/ListenButton';
import { Notice } from '../components/Notice';
import { RecordPanel } from '../components/RecordPanel';
import { SentenceText } from '../components/SentenceText';
import { WordList } from '../components/WordList';
import type { Lesson } from '../data/types';
import { useRecorder } from '../hooks/useRecorder';
import { useSpeech } from '../hooks/useSpeech';

type Props = {
  lesson: Lesson;
  /** 지금 보고 있는 문장의 순서 (0부터 시작) */
  step: number;
  onStep: (step: number) => void;
  onQuiz: () => void;
  onHome: () => void;
};

export function LearnScreen({ lesson, step, onStep, onQuiz, onHome }: Props) {
  const speech = useSpeech();
  const recorder = useRecorder();

  const sentence = lesson.sentences[step];
  const isLast = step === lesson.sentences.length - 1;
  const isMicrophoneOn = recorder.status === 'recording' || recorder.status === 'requesting';

  // 두 소리가 겹치지 않도록, 하나를 켜기 전에 다른 하나를 멈춥니다.
  const listen = () => {
    recorder.stopPlayback();
    speech.speak(sentence.koreanSentence);
  };
  const startRecording = () => {
    speech.stop();
    recorder.start();
  };
  const playRecording = () => {
    speech.stop();
    recorder.play();
  };

  return (
    <div className="mx-auto max-w-6xl px-5 pb-8 lg:px-10">
      <LessonHeader lesson={lesson} onHome={onHome}>
        <DishProgress sentences={lesson.sentences} current={step} />
      </LessonHeader>

      <div className="grid gap-5 lg:grid-cols-2 lg:gap-12">
        <img
          src={sentence.image.src}
          alt={sentence.image.alt}
          className="h-48 w-full rounded-3xl object-cover sm:h-72 lg:h-[72dvh]"
        />

        <div className="grid content-center gap-5">
          <SentenceText sentence={sentence} />
          <WordList words={sentence.vocabulary} />

          <ListenButton
            sentence={sentence.koreanSentence}
            isSpeaking={speech.speakingText !== null}
            onListen={listen}
            disabled={isMicrophoneOn}
          />
          {speech.error && <Notice message={speech.error} />}

          <RecordPanel recorder={recorder} onStart={startRecording} onPlay={playRecording} />

          <div className="flex gap-3">
            {step > 0 && (
              <Button variant="outline" onClick={() => onStep(step - 1)} aria-label="Previous sentence">
                <ArrowLeft aria-hidden className="size-6" />
              </Button>
            )}
            <Button onClick={() => (isLast ? onQuiz() : onStep(step + 1))} className="flex-1">
              {isLast ? 'Take the quiz' : 'Next sentence'}
              <ArrowRight aria-hidden className="size-6" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
