'use client';
import { useEffect, useRef } from 'react';

type Props = {
  onVisible: () => void;
  disabled?: boolean;
};

export default function InfiniteScrollSentinel({ onVisible, disabled }: Props) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!ref.current || disabled) return;
    const el = ref.current;
    const obs = new IntersectionObserver(
      entries => {
        if (entries.some(e => e.isIntersecting)) onVisible();
      },
      { rootMargin: '300px' }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [onVisible, disabled]);

  return <div ref={ref} style={{ height: 1 }} aria-hidden />;
}
