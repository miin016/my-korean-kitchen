import type { Lesson } from '../types';
import appleImage from '../../assets/images/apple.jpg';
import marketImage from '../../assets/images/market.jpg';
import strawberryImage from '../../assets/images/strawberry.jpg';

export const lesson04: Lesson = {
  lessonId: '04',
  lessonTitle: 'At the Market',
  lessonTitleKorean: '시장에서 장보기',
  sentences: [
    {
      koreanSentence: '딸기 있어요?',
      romanization: 'Ttalgi isseoyo?',
      englishTranslation: 'Do you have strawberries?',
      vocabulary: [
        { korean: '딸기', english: 'Strawberry' },
        { korean: '있어요?', english: 'Do you have' },
      ],
      image: { src: strawberryImage, alt: 'Fresh strawberries' },
    },
    {
      koreanSentence: '사과 두 개 주세요.',
      romanization: 'Sagwa du gae juseyo.',
      englishTranslation: 'Please give me two apples.',
      vocabulary: [
        { korean: '사과', english: 'Apple' },
        { korean: '두 개', english: 'Two' },
        { korean: '주세요', english: 'Please give me' },
      ],
      image: { src: appleImage, alt: 'Red apples at a market' },
    },
    {
      koreanSentence: '싸요.',
      romanization: 'Ssayo.',
      englishTranslation: "It's cheap.",
      vocabulary: [{ korean: '싸요', english: 'Cheap' }],
      image: { src: marketImage, alt: 'Side dishes for sale at a traditional Korean market' },
    },
  ],
};
