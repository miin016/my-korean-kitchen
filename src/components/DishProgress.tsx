import { Check } from 'lucide-react';
import type { Sentence } from '../data/types';

type Props = { sentences: Sentence[]; current: number };

/** 문장마다 작은 접시 하나. 배운 문장의 접시에 체크 표시가 붙습니다. */
export function DishProgress({ sentences, current }: Props) {
  return (
    <div
      role="img"
      aria-label={`Sentence ${current + 1} of ${sentences.length}`}
      className="flex shrink-0 gap-1 sm:gap-1.5"
    >
      {sentences.map((sentence, index) => {
        const isDone = index < current;
        const ring = index === current ? 'ring-carrot' : isDone ? 'ring-leaf' : 'ring-line';
        return (
          <span key={sentence.koreanSentence} className="relative">
            <img
              src={sentence.image.src}
              alt=""
              className={`size-8 rounded-full object-cover ring-2 ring-offset-2 ring-offset-cream sm:size-11 ${ring} ${index > current ? 'opacity-40 grayscale' : ''}`}
            />
            {isDone && (
              <span className="absolute -right-1 -bottom-1 grid size-4.5 place-items-center rounded-full bg-leaf text-white">
                <Check aria-hidden className="size-3" strokeWidth={4} />
              </span>
            )}
          </span>
        );
      })}
    </div>
  );
}
