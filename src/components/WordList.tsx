import type { Word } from '../data/types';

/** 주요 단어 목록. 예: 물 = Water */
export function WordList({ words }: { words: Word[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {words.map((word) => (
        <li key={word.korean} className="rounded-xl bg-rice px-3.5 py-2 text-lg">
          <span lang="ko" className="font-bold">
            {word.korean}
          </span>
          <span className="mx-1.5 text-ink-soft">=</span>
          {word.english}
        </li>
      ))}
    </ul>
  );
}
