import { useEffect, useRef } from 'react';
import { findLesson, findNextLesson, lessons } from './data/lessons';
import { useScreen, type Mode } from './hooks/useScreen';
import { CompleteScreen } from './screens/CompleteScreen';
import { HomeScreen } from './screens/HomeScreen';
import { LearnScreen } from './screens/LearnScreen';
import { LessonPickerScreen } from './screens/LessonPickerScreen';
import { QuizScreen } from './screens/QuizScreen';
import { ReviewScreen } from './screens/ReviewScreen';

export function App() {
  const { screen, go } = useScreen();
  const main = useRef<HTMLElement>(null);
  const isFirstScreen = useRef(true);

  // 화면이 바뀌면 맨 위로 올리고, 화면 낭독기가 새 화면부터 읽게 합니다.
  useEffect(() => {
    if (isFirstScreen.current) {
      isFirstScreen.current = false;
      return;
    }
    window.scrollTo(0, 0);
    main.current?.focus({ preventScroll: true });
  }, [screen]);

  const goHome = () => go({ name: 'home' });

  const openLesson = (mode: Mode, lessonId: string) =>
    go(mode === 'learn' ? { name: 'learn', lessonId, step: 0 } : { name: 'review', lessonId });

  // 레슨이 하나뿐이면 고르는 화면 없이 바로 시작합니다.
  const openMenu = (mode: Mode) =>
    lessons.length === 1 ? openLesson(mode, lessons[0].lessonId) : go({ name: 'pick', mode });

  const renderScreen = () => {
    if (screen.name === 'pick') {
      return (
        <LessonPickerScreen
          mode={screen.mode}
          onPick={(lessonId) => openLesson(screen.mode, lessonId)}
          onHome={goHome}
        />
      );
    }

    const lesson = 'lessonId' in screen ? findLesson(screen.lessonId) : undefined;
    if (screen.name === 'home' || !lesson) {
      return (
        <HomeScreen onLearn={() => openMenu('learn')} onReview={() => openMenu('review')} />
      );
    }

    const { lessonId } = lesson;
    switch (screen.name) {
      case 'learn':
        return (
          <LearnScreen
            key={screen.step}
            lesson={lesson}
            step={screen.step}
            onStep={(step) => go({ name: 'learn', lessonId, step })}
            onQuiz={() => go({ name: 'quiz', lessonId, mode: 'learn' })}
            onHome={goHome}
          />
        );
      case 'review':
        return (
          <ReviewScreen
            lesson={lesson}
            onQuiz={() => go({ name: 'quiz', lessonId, mode: 'review' })}
            onHome={goHome}
          />
        );
      case 'quiz':
        return (
          <QuizScreen
            lesson={lesson}
            onFinish={() => go({ name: 'complete', lessonId, mode: screen.mode })}
            onHome={goHome}
          />
        );
      case 'complete':
        return (
          <CompleteScreen
            lesson={lesson}
            nextLesson={findNextLesson(lessonId)}
            mode={screen.mode}
            onNextLesson={(nextId) => openLesson('learn', nextId)}
            onReview={() => openLesson('review', lessonId)}
            onHome={goHome}
          />
        );
    }
  };

  return (
    <main ref={main} tabIndex={-1} className="min-h-dvh">
      {renderScreen()}
    </main>
  );
}
