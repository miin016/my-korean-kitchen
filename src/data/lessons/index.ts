import type { Lesson } from '../types';
import { lesson01 } from './lesson01';
import { lesson02 } from './lesson02';
import { lesson03 } from './lesson03';
import { lesson04 } from './lesson04';
import { lesson05 } from './lesson05';

// 초급 과정의 레슨 목록입니다. 여기에 적힌 순서대로 화면에 나옵니다.
//
// 새 레슨을 추가하는 방법
// 1) lesson05.ts 를 복사해 lesson06.ts 를 만들고 내용을 바꿉니다.
// 2) 위에 import 한 줄을 추가하고, 아래 목록에 lesson06 을 넣습니다.
export const lessons: Lesson[] = [lesson01, lesson02, lesson03, lesson04, lesson05];

export function findLesson(lessonId: string): Lesson | undefined {
  return lessons.find((lesson) => lesson.lessonId === lessonId);
}

/** 바로 다음 레슨. 마지막 레슨이면 undefined 입니다. */
export function findNextLesson(lessonId: string): Lesson | undefined {
  const index = lessons.findIndex((lesson) => lesson.lessonId === lessonId);
  return index === -1 ? undefined : lessons[index + 1];
}
