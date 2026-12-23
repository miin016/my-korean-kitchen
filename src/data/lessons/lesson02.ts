import type { Lesson } from '../types';
import chiliImage from '../../assets/images/chili.jpg';
import emptyBowlImage from '../../assets/images/empty-bowl.jpg';
import kimchiTubImage from '../../assets/images/kimchi-tub.jpg';

export const lesson02: Lesson = {
  lessonId: '02',
  lessonTitle: 'Talking About Food',
  lessonTitleKorean: '맛과 배고픔 말하기',
  sentences: [
    {
      koreanSentence: '배고파요.',
      romanization: 'Baegopayo.',
      englishTranslation: "I'm hungry.",
      vocabulary: [{ korean: '배고파요', english: 'Hungry' }],
      image: { src: emptyBowlImage, alt: 'An empty bowl with chopsticks' },
    },
    {
      koreanSentence: '매워요.',
      romanization: 'Maewoyo.',
      englishTranslation: "It's spicy.",
      vocabulary: [{ korean: '매워요', english: 'Spicy' }],
      image: { src: chiliImage, alt: 'Red Korean chili peppers' },
    },
    {
      koreanSentence: '김치를 좋아해요.',
      romanization: 'Gimchireul joahaeyo.',
      englishTranslation: 'I like kimchi.',
      vocabulary: [
        { korean: '김치', english: 'Kimchi' },
        { korean: '좋아해요', english: 'Like' },
      ],
      image: { src: kimchiTubImage, alt: 'A tub full of fresh kimchi' },
    },
  ],
};
