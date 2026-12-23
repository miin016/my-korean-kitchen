import { CircleAlert } from 'lucide-react';

/** 음성·녹음에 문제가 생겼을 때 보여 주는 안내 상자입니다. */
export function Notice({ message }: { message: string }) {
  return (
    <p
      role="alert"
      className="flex items-start gap-2.5 rounded-xl border border-carrot/40 bg-carrot-soft px-4 py-3 text-base"
    >
      <CircleAlert aria-hidden className="mt-0.5 size-5 shrink-0 text-carrot" />
      {message}
    </p>
  );
}
