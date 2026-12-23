import { BookOpen, ChartNoAxesColumn, RotateCcw } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import heroImage from '../assets/images/hero.jpg';

type Props = { onLearn: () => void; onReview: () => void };

export function HomeScreen({ onLearn, onReview }: Props) {
  return (
    <div className="mx-auto grid min-h-dvh max-w-6xl content-start lg:grid-cols-2 lg:content-center lg:gap-14 lg:px-10 lg:py-10">
      <img
        src={heroImage}
        alt="Bibimbap, a bowl of rice with vegetables and egg, next to a dish of radish kimchi"
        className="h-[34dvh] min-h-52 w-full rounded-b-[2.5rem] object-cover lg:order-2 lg:h-[76dvh] lg:rounded-[2.5rem]"
      />

      <div className="mx-auto w-full max-w-xl px-5 py-7 lg:self-center lg:px-0">
        <h1 className="text-4xl leading-tight font-extrabold tracking-tight text-leaf sm:text-5xl lg:text-6xl">
          My Korean Kitchen
        </h1>
        <p className="mt-2 text-xl text-ink-soft lg:text-2xl">Learn Korean through food!</p>

        <nav aria-label="Main menu" className="mt-7 grid gap-3.5 lg:mt-10">
          <MenuButton
            icon={BookOpen}
            title="Start Learning"
            detail="A few short sentences and a quick quiz"
            onClick={onLearn}
            className="bg-leaf text-white hover:bg-leaf-deep"
            iconClassName="bg-white/15"
          />
          <MenuButton
            icon={RotateCcw}
            title="Review"
            detail="Listen again, then test yourself"
            onClick={onReview}
            className="border-2 border-leaf bg-white text-leaf hover:bg-leaf-soft"
            iconClassName="bg-leaf-soft"
          />

          {/* 아직 만들지 않은 기능이라 누를 수 있는 버튼으로 만들지 않았습니다. */}
          <div className="flex items-center gap-4 rounded-3xl border-2 border-dashed border-line p-4 text-ink-soft">
            <span className="grid size-13 shrink-0 place-items-center rounded-2xl bg-rice">
              <ChartNoAxesColumn aria-hidden className="size-6" />
            </span>
            <span className="flex-1 text-xl font-bold">My Progress</span>
            <span className="text-base">Coming soon</span>
          </div>
        </nav>
      </div>
    </div>
  );
}

type MenuButtonProps = {
  icon: LucideIcon;
  title: string;
  detail: string;
  onClick: () => void;
  className: string;
  iconClassName: string;
};

function MenuButton({ icon: Icon, title, detail, onClick, className, iconClassName }: MenuButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex items-center gap-4 rounded-3xl p-4 text-left transition-colors ${className}`}
    >
      <span className={`grid size-13 shrink-0 place-items-center rounded-2xl ${iconClassName}`}>
        <Icon aria-hidden className="size-6" />
      </span>
      <span>
        <span className="block text-xl font-bold">{title}</span>
        <span className="block text-base opacity-85">{detail}</span>
      </span>
    </button>
  );
}
