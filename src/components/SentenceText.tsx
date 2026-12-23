import type { Sentence } from '../data/types';

type Props = { sentence: Sentence; size?: 'large' | 'small' };

/** 한국어 → 영어 번역 → 로마자 발음 순서로 문장을 보여 줍니다. */
export function SentenceText({ sentence, size = 'large' }: Props) {
  const isLarge = size === 'large';
  return (
    <div>
      <p
        lang="ko"
        className={`leading-tight font-extrabold text-leaf ${isLarge ? 'text-5xl lg:text-6xl' : 'text-3xl'}`}
      >
        {sentence.koreanSentence}
      </p>
      <p className={`mt-2 ${isLarge ? 'text-xl lg:text-2xl' : 'text-lg'}`}>
        {sentence.englishTranslation}
      </p>
      <p className={`text-ink-soft ${isLarge ? 'mt-4 text-lg' : 'mt-1 text-base'}`}>
        {isLarge && <span className="mr-2 text-base">Say it like this:</span>}
        <span lang="ko-Latn" className="font-bold text-carrot">
          {sentence.romanization}
        </span>
      </p>
    </div>
  );
}
