import { ArrowRight, Check, X } from 'lucide-react';
import { useState } from 'react';
import { Button } from '../components/Button';
import { LessonHeader } from '../components/LessonHeader';
import { WordList } from '../components/WordList';
import type { Lesson } from '../data/types';
import { createQuiz } from '../quiz/createQuiz';

type Props = { lesson: Lesson; onFinish: () => void; onHome: () => void };

export function QuizScreen({ lesson, onFinish, onHome }: Props) {
  const [questions] = useState(() => createQuiz(lesson));
  const [index, setIndex] = useState(0);
  // 지금까지 고른 답. 틀리면 다시 고를 수 있습니다.
  const [picked, setPicked] = useState<string[]>([]);

  const { answer, choices } = questions[index];
  const isSolved = picked.includes(answer.koreanSentence);
  const isLast = index === questions.length - 1;

  const goNext = () => {
    if (isLast) {
      onFinish();
      return;
    }
    setIndex(index + 1);
    setPicked([]);
    window.scrollTo(0, 0);
  };

  return (
    <div className="mx-auto max-w-2xl px-5 pb-8">
      <LessonHeader lesson={lesson} onHome={onHome}>
        <p className="shrink-0 rounded-xl bg-rice px-3 py-1.5 font-bold">
          <span className="sr-only">Question </span>
          {index + 1} / {questions.length}
        </p>
      </LessonHeader>

      <h2 className="mt-3 text-2xl leading-snug font-bold sm:text-3xl">
        How do you say “{withoutPeriod(answer.englishTranslation)}” in Korean?
      </h2>

      <ol className="mt-6 grid gap-3">
        {choices.map((choice, choiceIndex) => {
          const isPicked = picked.includes(choice);
          const isAnswer = choice === answer.koreanSentence;
          const look = !isPicked
            ? isSolved
              ? 'border-line bg-white opacity-50'
              : 'border-line bg-white hover:border-leaf hover:bg-leaf-soft'
            : isAnswer
              ? 'border-leaf bg-leaf text-white'
              : 'border-carrot/50 bg-carrot-soft';
          return (
            <li key={choice}>
              <button
                type="button"
                onClick={() => setPicked([...picked, choice])}
                disabled={isPicked || isSolved}
                className={`flex min-h-18 w-full items-center gap-4 rounded-2xl border-2 px-5 py-3 text-left transition-colors ${look}`}
              >
                <span aria-hidden className="text-lg font-bold opacity-70">
                  {choiceIndex + 1}
                </span>
                <span lang="ko" className="flex-1 text-2xl font-bold">
                  {choice}
                </span>
                {isPicked && isAnswer && <Check aria-hidden className="size-7" strokeWidth={3} />}
                {isPicked && !isAnswer && <X aria-hidden className="size-7 text-carrot" strokeWidth={3} />}
              </button>
            </li>
          );
        })}
      </ol>

      <div aria-live="polite" className="mt-5">
        {isSolved ? (
          <div className="rounded-2xl bg-leaf-soft p-5">
            <p className="text-xl font-bold text-leaf">Correct!</p>
            <p className="mt-1 mb-3 text-lg">
              <span lang="ko" className="font-bold">
                {answer.koreanSentence}
              </span>{' '}
              ({answer.romanization}) means “{answer.englishTranslation}”
            </p>
            <WordList words={answer.vocabulary} />
          </div>
        ) : (
          picked.length > 0 && (
            <p className="rounded-2xl bg-carrot-soft p-5 text-lg font-bold">
              Not quite. Try another answer!
            </p>
          )
        )}
      </div>

      {isSolved && (
        <Button onClick={goNext} className="mt-5 w-full">
          {isLast ? 'Finish' : 'Next question'}
          <ArrowRight aria-hidden className="size-6" />
        </Button>
      )}
    </div>
  );
}

/** 질문 안에 넣을 때 문장 끝의 마침표를 뺍니다. */
function withoutPeriod(text: string) {
  return text.replace(/\.$/, '');
}
