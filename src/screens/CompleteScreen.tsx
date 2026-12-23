import { ArrowRight, House, RotateCcw } from 'lucide-react';
import { Button } from '../components/Button';
import type { Lesson } from '../data/types';
import type { Mode } from '../hooks/useScreen';

type Props = {
  lesson: Lesson;
  /** 다음 레슨. 마지막 레슨이면 없습니다. */
  nextLesson?: Lesson;
  mode: Mode;
  onNextLesson: (lessonId: string) => void;
  onReview: () => void;
  onHome: () => void;
};

export function CompleteScreen({ lesson, nextLesson, mode, onNextLesson, onReview, onHome }: Props) {
  const isLearn = mode === 'learn';
  const showNext = isLearn && nextLesson !== undefined;
  return (
    <div className="mx-auto grid min-h-dvh max-w-xl content-center gap-7 px-5 py-8 text-center">
      <div className="flex justify-center -space-x-5">
        {lesson.sentences.map((sentence) => (
          <img
            key={sentence.koreanSentence}
            src={sentence.image.src}
            alt=""
            className="size-28 rounded-full border-4 border-cream object-cover sm:size-36"
          />
        ))}
      </div>

      <div>
        <h1 className="text-4xl leading-tight font-extrabold text-leaf sm:text-5xl">
          Lesson {lesson.lessonId} {isLearn ? 'complete!' : 'review complete!'}
        </h1>
        <p className="mt-3 text-xl">
          {isLearn
            ? `Great job! You can now say ${lesson.sentences.length} sentences in Korean.`
            : `Great job! You reviewed ${lesson.sentences.length} sentences.`}
        </p>
        {isLearn && !nextLesson && (
          <p className="mt-2 text-xl font-bold text-carrot">
            This is the last lesson of the beginner course.
          </p>
        )}
      </div>

      <ul className="grid gap-2 rounded-3xl border border-line bg-white p-5 text-left">
        {lesson.sentences.map((sentence) => (
          <li
            key={sentence.koreanSentence}
            className="flex flex-wrap items-baseline justify-between gap-x-4"
          >
            <span lang="ko" className="text-xl font-bold text-leaf">
              {sentence.koreanSentence}
            </span>
            <span className="text-ink-soft">{sentence.englishTranslation}</span>
          </li>
        ))}
      </ul>

      <div className="grid gap-3 sm:grid-cols-2">
        {showNext && (
          <Button onClick={() => onNextLesson(nextLesson.lessonId)} className="sm:col-span-2">
            Next: {nextLesson.lessonTitle}
            <ArrowRight aria-hidden className="size-6 shrink-0" />
          </Button>
        )}
        <Button variant={showNext ? 'outline' : 'primary'} onClick={onHome} className="sm:order-2">
          <House aria-hidden className="size-6" />
          Back to home
        </Button>
        <Button variant="outline" onClick={onReview}>
          <RotateCcw aria-hidden className="size-5" />
          Review again
        </Button>
      </div>
    </div>
  );
}
