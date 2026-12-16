'use client';

import { useEffect } from 'react';
import MagneticButton from './ui/MagneticButton';
import LadybugMark from './ui/LadybugMark';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('Application error:', error.message || error.name);
  }, [error]);

  return (
    <section className="min-h-[100svh] flex flex-col items-center justify-center text-center px-6 py-20 max-w-[680px] mx-auto">
      <LadybugMark className="w-16 h-16 mb-6" />
      <p className="text-[0.76rem] uppercase tracking-[0.18em] text-[#2e513e]">Unexpected hiccup</p>
      <h1 className="mt-3 font-serif-display font-light text-[clamp(2.2rem,5.5vw,4rem)] leading-[1.06] tracking-[-0.03em] text-[#133422]">
        Something slipped <em className="italic">off course.</em>
      </h1>
      <p className="mt-5 text-[1.02rem] leading-[1.65] text-[#133422]/75 max-w-[42ch]">
        Give it another try or drift back to the start.
      </p>
      <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
        <MagneticButton onClick={reset} variant="ink">
          <span>Try again</span>
        </MagneticButton>
        <MagneticButton href="/" variant="ghost">
          <span>Back home</span>
        </MagneticButton>
      </div>
    </section>
  );
}
