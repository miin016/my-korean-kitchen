import type { Lesson } from '../types';
import { lesson01 } from './lesson01';

// 새 레슨을 추가하는 방법
// 1) lesson01.ts 를 복사해 lesson02.ts 를 만들고 내용을 바꿉니다.
// 2) 위에 import 한 줄을 추가하고, 아래 목록에 lesson02 를 넣습니다.
// 레슨이 2개 이상이 되면 레슨을 고르는 화면이 자동으로 나타납니다.
export const lessons: Lesson[] = [lesson01];

export function findLesson(lessonId: string): Lesson | undefined {
  return lessons.find((lesson) => lesson.lessonId === lessonId);
}
