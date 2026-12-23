// 학습 데이터의 모양(타입)을 정의하는 파일입니다.

/** 주요 단어 한 개. 예: 물 = Water */
export type Word = {
  korean: string;
  english: string;
};

/** 학습 문장 한 개 */
export type Sentence = {
  koreanSentence: string;
  romanization: string;
  englishTranslation: string;
  vocabulary: Word[];
  image: { src: string; alt: string };
};

/** 레슨 한 개. 문장은 2~3개를 권장합니다. */
export type Lesson = {
  lessonId: string;
  lessonTitle: string;
  lessonTitleKorean: string;
  sentences: Sentence[];
};
