import { ArrowRight } from 'lucide-react';
import { Button } from '../components/Button';
import { LessonHeader } from '../components/LessonHeader';
import { ListenButton } from '../components/ListenButton';
import { Notice } from '../components/Notice';
import { SentenceText } from '../components/SentenceText';
import type { Lesson } from '../data/types';
import { useSpeech } from '../hooks/useSpeech';

type Props = { lesson: Lesson; onQuiz: () => void; onHome: () => void };

/** 배운 문장을 한눈에 다시 보고 듣는 화면입니다. */
export function ReviewScreen({ lesson, onQuiz, onHome }: Props) {
  const speech = useSpeech();

  return (
    <div className="mx-auto max-w-3xl px-5 pb-8">
      <LessonHeader lesson={lesson} onHome={onHome} />

      <ul className="grid gap-3.5">
        {lesson.sentences.map((sentence) => (
          <li
            key={sentence.koreanSentence}
            className="grid gap-4 rounded-3xl border border-line bg-white p-4 sm:grid-cols-[1fr_auto] sm:items-center"
          >
            <div className="flex items-center gap-4">
              <img
                src={sentence.image.src}
                alt=""
                className="size-20 shrink-0 rounded-full object-cover sm:size-24"
              />
              <SentenceText sentence={sentence} size="small" />
            </div>
            <ListenButton
              sentence={sentence.koreanSentence}
              isSpeaking={speech.speakingText === sentence.koreanSentence}
              onListen={() => speech.speak(sentence.koreanSentence)}
              className="sm:min-w-38"
            />
          </li>
        ))}
      </ul>

      {speech.error && (
        <div className="mt-4">
          <Notice message={speech.error} />
        </div>
      )}

      <Button onClick={onQuiz} className="mt-5 w-full">
        Take the quiz
        <ArrowRight aria-hidden className="size-6" />
      </Button>
    </div>
  );
}
