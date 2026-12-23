import type { Lesson } from '../types';
import deliciousImage from '../../assets/images/delicious.jpg';
import kimchiImage from '../../assets/images/kimchi.jpg';
import waterImage from '../../assets/images/water.jpg';

export const lesson01: Lesson = {
  lessonId: '01',
  lessonTitle: 'Ordering Food',
  lessonTitleKorean: '식당에서 음식 주문하기',
  sentences: [
    {
      koreanSentence: '김치 주세요.',
      romanization: 'Gimchi juseyo.',
      englishTranslation: 'Please give me kimchi.',
      vocabulary: [
        { korean: '김치', english: 'Kimchi' },
        { korean: '주세요', english: 'Please give me' },
      ],
      image: { src: kimchiImage, alt: 'Kimchi' },
    },
    {
      koreanSentence: '물 주세요.',
      romanization: 'Mul juseyo.',
      englishTranslation: 'Please give me water.',
      vocabulary: [
        { korean: '물', english: 'Water' },
        { korean: '주세요', english: 'Please give me' },
      ],
      image: { src: waterImage, alt: 'A glass of water' },
    },
    {
      koreanSentence: '맛있어요.',
      romanization: 'Masisseoyo.',
      englishTranslation: "It's delicious.",
      vocabulary: [{ korean: '맛있어요', english: 'Delicious' }],
      image: { src: deliciousImage, alt: 'A Korean meal' },
    },
  ],
};
