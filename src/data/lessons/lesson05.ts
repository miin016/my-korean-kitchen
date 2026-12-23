import type { Lesson } from '../types';
import fullTableImage from '../../assets/images/full-table.jpg';
import sharedTableImage from '../../assets/images/shared-table.jpg';
import tteokgukImage from '../../assets/images/tteokguk.jpg';

export const lesson05: Lesson = {
  lessonId: '05',
  lessonTitle: 'Eating Together',
  lessonTitleKorean: '함께 먹기',
  sentences: [
    {
      koreanSentence: '떡국을 먹어요.',
      romanization: 'Tteokgugeul meogeoyo.',
      englishTranslation: 'I eat rice cake soup.',
      vocabulary: [
        { korean: '떡국', english: 'Rice cake soup' },
        { korean: '먹어요', english: 'Eat' },
      ],
      image: { src: tteokgukImage, alt: 'Tteokguk, Korean rice cake soup' },
    },
    {
      koreanSentence: '같이 먹어요.',
      romanization: 'Gachi meogeoyo.',
      englishTranslation: "Let's eat together.",
      vocabulary: [
        { korean: '같이', english: 'Together' },
        { korean: '먹어요', english: 'Eat' },
      ],
      image: { src: sharedTableImage, alt: 'A table full of Korean food to share' },
    },
    {
      koreanSentence: '배불러요.',
      romanization: 'Baebulleoyo.',
      englishTranslation: "I'm full.",
      vocabulary: [{ korean: '배불러요', english: 'Full' }],
      image: { src: fullTableImage, alt: 'Many small Korean dishes' },
    },
  ],
};
