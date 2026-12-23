import type { Lesson, Sentence } from '../data/types';

// 레슨의 문장으로 퀴즈를 자동으로 만듭니다.
// 새 레슨을 추가해도 퀴즈를 따로 쓸 필요가 없습니다.

export type Question = {
  answer: Sentence;
  /** 보기로 나오는 한국어 문장 (정답 1개 포함, 최대 3개) */
  choices: string[];
};

const MAX_CHOICES = 3;

function shuffle<T>(items: T[]): T[] {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

export function createQuiz(lesson: Lesson): Question[] {
  return shuffle(lesson.sentences).map((answer) => {
    const others = lesson.sentences
      .filter((sentence) => sentence !== answer)
      .map((sentence) => sentence.koreanSentence);
    const wrongChoices = shuffle(others).slice(0, MAX_CHOICES - 1);
    return { answer, choices: shuffle([answer.koreanSentence, ...wrongChoices]) };
  });
}
