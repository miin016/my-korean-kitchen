import type { ComponentProps } from 'react';

const VARIANTS = {
  /** 다음 단계로 넘어가는 버튼 (짙은 녹색) */
  primary: 'bg-leaf text-white hover:bg-leaf-deep',
  /** 듣기·녹음처럼 소리를 내는 버튼 (주황색) */
  accent: 'bg-carrot text-white hover:bg-carrot-deep',
  /** 보조 버튼 (테두리만) */
  outline: 'border-2 border-leaf bg-white text-leaf hover:bg-leaf-soft',
};

type Props = ComponentProps<'button'> & { variant?: keyof typeof VARIANTS };

export function Button({ variant = 'primary', className = '', ...props }: Props) {
  return (
    <button
      type="button"
      className={`flex min-h-14 items-center justify-center gap-2.5 rounded-2xl px-6 py-3 text-lg font-bold transition-colors disabled:opacity-50 ${VARIANTS[variant]} ${className}`}
      {...props}
    />
  );
}
