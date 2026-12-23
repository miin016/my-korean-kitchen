import { useCallback, useEffect, useState } from 'react';

/** Start Learning 으로 들어왔는지, Review 로 들어왔는지를 나타냅니다. */
export type Mode = 'learn' | 'review';

/** 앱에 있는 화면의 종류입니다. */
export type Screen =
  | { name: 'home' }
  | { name: 'pick'; mode: Mode }
  | { name: 'learn'; lessonId: string; step: number }
  | { name: 'review'; lessonId: string }
  | { name: 'quiz'; lessonId: string; mode: Mode }
  | { name: 'complete'; lessonId: string; mode: Mode };

const HOME: Screen = { name: 'home' };

/** 현재 화면을 기억합니다. 휴대폰·브라우저의 '뒤로' 버튼으로도 이전 화면에 돌아갈 수 있습니다. */
export function useScreen() {
  const [screen, setScreen] = useState<Screen>(HOME);

  useEffect(() => {
    window.history.replaceState(HOME, '');
    const onBack = (event: PopStateEvent) => setScreen((event.state as Screen | null) ?? HOME);
    window.addEventListener('popstate', onBack);
    return () => window.removeEventListener('popstate', onBack);
  }, []);

  const go = useCallback((next: Screen) => {
    window.history.pushState(next, '');
    setScreen(next);
  }, []);

  return { screen, go };
}
