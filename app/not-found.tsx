import type { Metadata } from 'next';
import { INSTAGRAM_URL } from './site';
import MagneticButton from './ui/MagneticButton';
import LadybugMark from './ui/LadybugMark';

export const metadata: Metadata = {
  title: 'Page Not Found',
  description: 'The page you are looking for could not be found.',
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFound() {
  return (
    <section className="min-h-[100svh] flex flex-col items-center justify-center text-center px-6 py-20 max-w-[680px] mx-auto">
      <LadybugMark className="w-16 h-16 mb-6" />
      <p className="text-[0.76rem] uppercase tracking-[0.18em] text-[#2e513e]">404 · Lost in the clouds</p>
      <h1 className="mt-3 font-serif-display font-light text-[clamp(2.4rem,6vw,4.4rem)] leading-[1.04] tracking-[-0.03em] text-[#133422]">
        We couldn’t find <em className="italic">that page.</em>
      </h1>
      <p className="mt-5 text-[1.02rem] leading-[1.65] text-[#133422]/75 max-w-[40ch]">
        It may have drifted somewhere else. Head back home or find us on Instagram.
      </p>
      <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
        <MagneticButton href="/" variant="ink">
          <span>Back to the sky</span>
          <span aria-hidden="true">→</span>
        </MagneticButton>
        <MagneticButton
          href={INSTAGRAM_URL}
          target="_blank"
          rel="noopener noreferrer nofollow"
          variant="ghost"
        >
          <span>@yeshelpnetwork</span>
          <span aria-hidden="true">↗</span>
        </MagneticButton>
      </div>
    </section>
  );
}
