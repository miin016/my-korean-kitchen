import { House } from 'lucide-react';
import type { ReactNode } from 'react';
import type { Lesson } from '../data/types';

type Props = { lesson: Lesson; onHome: () => void; children?: ReactNode };

/** 학습·복습·퀴즈 화면 위쪽의 레슨 제목과 홈 버튼입니다. */
export function LessonHeader({ lesson, onHome, children }: Props) {
  return (
    <header className="flex items-center gap-3 py-4">
      <button
        type="button"
        onClick={onHome}
        aria-label="Home"
        className="grid size-12 shrink-0 place-items-center rounded-2xl border border-line bg-white text-leaf hover:bg-leaf-soft"
      >
        <House aria-hidden className="size-6" />
      </button>
      <div className="min-w-0 flex-1">
        <h1 className="leading-tight font-bold">
          <span className="inline-block">Lesson {lesson.lessonId}:</span>{' '}
          <span className="inline-block">{lesson.lessonTitle}</span>
        </h1>
        <p lang="ko" className="text-sm leading-snug text-ink-soft">
          {lesson.lessonTitleKorean}
        </p>
      </div>
      {children}
    </header>
  );
}
