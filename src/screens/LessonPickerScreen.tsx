import { House } from 'lucide-react';
import { lessons } from '../data/lessons';
import type { Mode } from '../hooks/useScreen';

type Props = { mode: Mode; onPick: (lessonId: string) => void; onHome: () => void };

/** 레슨을 고르는 화면. 레슨이 2개 이상일 때만 나타납니다. */
export function LessonPickerScreen({ mode, onPick, onHome }: Props) {
  return (
    <div className="mx-auto max-w-2xl px-5 pb-10">
      <header className="flex items-center gap-3 py-4">
        <button
          type="button"
          onClick={onHome}
          aria-label="Home"
          className="grid size-12 shrink-0 place-items-center rounded-2xl border border-line bg-white text-leaf hover:bg-leaf-soft"
        >
          <House aria-hidden className="size-6" />
        </button>
        <h1 className="text-xl font-bold">
          {mode === 'learn' ? 'Choose a lesson' : 'Choose a lesson to review'}
        </h1>
      </header>

      <ul className="mt-2 grid gap-3.5">
        {lessons.map((lesson) => (
          <li key={lesson.lessonId}>
            <button
              type="button"
              onClick={() => onPick(lesson.lessonId)}
              className="flex w-full items-center gap-4 rounded-3xl border border-line bg-white p-3 text-left hover:bg-leaf-soft"
            >
              <img
                src={lesson.sentences[0].image.src}
                alt=""
                loading="lazy"
                className="size-20 shrink-0 rounded-2xl object-cover"
              />
              <span>
                <span className="block text-base text-ink-soft">Lesson {lesson.lessonId}</span>
                <span className="block text-xl font-bold text-leaf">{lesson.lessonTitle}</span>
                <span lang="ko" className="block text-base text-ink-soft">
                  {lesson.lessonTitleKorean}
                </span>
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
