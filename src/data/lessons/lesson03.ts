import type { Lesson } from '../types';
import finishedImage from '../../assets/images/finished-meal.jpg';
import gimbapImage from '../../assets/images/gimbap.jpg';
import pancakesImage from '../../assets/images/pancakes.jpg';

export const lesson03: Lesson = {
  lessonId: '03',
  lessonTitle: 'At the Restaurant',
  lessonTitleKorean: '식당에서 계산하기',
  sentences: [
    {
      koreanSentence: '이거 주세요.',
      romanization: 'Igeo juseyo.',
      englishTranslation: 'Please give me this.',
      vocabulary: [
        { korean: '이거', english: 'This' },
        { korean: '주세요', english: 'Please give me' },
      ],
      image: { src: gimbapImage, alt: 'A plate of gimbap, Korean seaweed rice rolls' },
    },
    {
      koreanSentence: '얼마예요?',
      romanization: 'Eolmayeyo?',
      englishTranslation: 'How much is it?',
      vocabulary: [{ korean: '얼마예요', english: 'How much is it' }],
      image: { src: pancakesImage, alt: 'Korean pancakes for sale at a market' },
    },
    {
      koreanSentence: '잘 먹었습니다.',
      romanization: 'Jal meogeotseumnida.',
      englishTranslation: 'Thank you for the meal.',
      vocabulary: [{ korean: '잘 먹었습니다', english: 'Thank you for the meal (after eating)' }],
      image: { src: finishedImage, alt: 'Empty dishes after a meal' },
    },
  ],
};
