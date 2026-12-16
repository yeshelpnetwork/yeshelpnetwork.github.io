'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';

/* ── Masked Typographic Line Reveal ── */
export function RevealLine({
  children,
  delay = 0,
  className = '',
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -6% 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <span ref={ref} className={`reveal-mask ${className}`}>
      <span
        className={`reveal-line ${visible ? 'is-visible' : ''}`}
        style={{ transitionDelay: `${delay}ms` }}
      >
        {children}
      </span>
    </span>
  );
}

/* ── Soft Rise Reveal ── */
export function RevealFade({
  children,
  delay = 0,
  className = '',
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -5% 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`reveal-fade ${visible ? 'is-visible' : ''} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

/* ── Scroll-Scrubbed Parallax + Gentle Tilt Settling ── */
export function ParallaxFrame({
  children,
  speed = 42,
  tilt = 0,
  className = '',
}: {
  children: ReactNode;
  speed?: number;
  tilt?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const el = ref.current;
    if (!el) return;

    let raf = 0;
    let curY = 0;
    let curR = tilt;

    const tick = () => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // -1 when below screen, 0 at center, +1 when above screen
      const center = rect.top + rect.height / 2;
      const norm = Math.max(-1.35, Math.min(1.35, (vh / 2 - center) / (vh * 0.72)));

      const targetY = norm * speed;
      const targetR = tilt * (1 - Math.max(0, 1 - Math.abs(norm) * 1.15));

      curY += (targetY - curY) * 0.1;
      curR += (targetR - curR) * 0.1;

      el.style.transform = `translate3d(0, ${curY.toFixed(1)}px, 0) rotate(${curR.toFixed(2)}deg)`;
      raf = window.requestAnimationFrame(tick);
    };

    raf = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(raf);
  }, [speed, tilt]);

  return (
    <div ref={ref} className={`will-change-transform ${className}`}>
      {children}
    </div>
  );
}

/* ── Scroll-Scrubbed Kinetic Typographic Ribbon ── */
export function KineticRibbon({
  phrases,
  direction = 1,
  className = '',
}: {
  phrases: string[];
  direction?: 1 | -1;
  className?: string;
}) {
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const track = trackRef.current;
    if (!track) return;

    let raf = 0;
    let currentX = 0;

    const tick = () => {
      const rect = track.getBoundingClientRect();
      const vh = window.innerHeight;
      const progress = (vh - rect.top) / (vh + rect.height);
      const clamped = Math.max(-0.3, Math.min(1.3, progress));
      const targetX = (clamped - 0.5) * 260 * direction;

      currentX += (targetX - currentX) * 0.085;
      track.style.transform = `translate3d(${currentX.toFixed(1)}px, 0, 0)`;
      raf = window.requestAnimationFrame(tick);
    };

    raf = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(raf);
  }, [direction]);

  const repeated = [...phrases, ...phrases, ...phrases];

  return (
    <div className={`overflow-hidden select-none py-3 ${className}`} aria-hidden="true">
      <div
        ref={trackRef}
        className="flex items-center gap-8 sm:gap-12 whitespace-nowrap will-change-transform -ml-[20vw]"
      >
        {repeated.map((phrase, idx) => (
          <span key={`${phrase}-${idx}`} className="inline-flex items-center gap-8 sm:gap-12">
            <span className="font-serif-display italic font-light text-[clamp(1.9rem,4.4vw,3.8rem)] tracking-[-0.025em] text-[#133422]/85">
              {phrase}
            </span>
            <span className="inline-block w-2 h-2 rounded-full bg-[#df362b]/75" />
          </span>
        ))}
      </div>
    </div>
  );
}

/* ── Scroll-Driven Horizontal Photo Drift (Vertical Scroll → Horizontal Filmstrip) ── */
export type MomentPhoto = {
  src: string;
  alt: string;
  caption: string;
  where: string;
  aspect: string;
  offsetY?: string;
  objectPosition?: string;
};

export function HorizontalPhotoDrift({ photos }: { photos: MomentPhoto[] }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const wrap = wrapRef.current;
    const track = trackRef.current;
    if (!wrap || !track) return;

    let raf = 0;
    let curX = 0;

    const tick = () => {
      const rect = wrap.getBoundingClientRect();
      const vh = window.innerHeight;
      const progress = (vh - rect.top) / (vh + rect.height);
      const clamped = Math.max(0, Math.min(1, progress));

      const overflow = Math.max(0, track.scrollWidth - window.innerWidth + 140);
      const maxShift = Math.min(overflow, window.innerWidth < 768 ? overflow * 0.68 : overflow * 0.85);
      const targetX = -clamped * maxShift;

      curX += (targetX - curX) * 0.08;
      track.style.transform = `translate3d(${curX.toFixed(1)}px, 0, 0)`;
      raf = window.requestAnimationFrame(tick);
    };

    raf = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(raf);
  }, []);

  return (
    <div ref={wrapRef} className="overflow-hidden py-8 sm:py-12">
      <div
        ref={trackRef}
        className="flex items-end gap-6 sm:gap-10 px-6 sm:px-14 w-max will-change-transform"
      >
        {photos.map((photo, idx) => (
          <figure
            key={photo.src}
            className="group relative flex-shrink-0"
            style={{
              width: idx % 2 === 0 ? 'clamp(260px, 30vw, 410px)' : 'clamp(240px, 26vw, 355px)',
              transform: photo.offsetY ? `translateY(${photo.offsetY})` : undefined,
            }}
          >
            <div
              className="photo-canvas w-full"
              style={{ aspectRatio: photo.aspect }}
            >
              <img
                src={photo.src}
                alt={photo.alt}
                loading="lazy"
                className="w-full h-full object-cover"
                style={{ objectPosition: photo.objectPosition ?? 'center' }}
              />
            </div>
            <figcaption className="mt-3.5 flex items-baseline justify-between gap-4">
              <span className="font-hand text-[1.25rem] leading-tight text-[#133422]">
                {photo.caption}
              </span>
              <span className="text-[0.72rem] uppercase tracking-[0.14em] text-[#2e513e]/75 shrink-0">
                {photo.where}
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}

/* ── Whisper-Quiet Altitude Thread (Replaces Traditional Header!) ── */
const SECTIONS = [
  { id: 'sky', label: 'Sky' },
  { id: 'heart', label: 'Story' },
  { id: 'moments', label: 'Moments' },
  { id: 'gatherings', label: 'Gatherings' },
  { id: 'yeshal', label: 'Founder' },
  { id: 'connect', label: 'Connect' },
];

export function ScrollCompass() {
  const [progress, setProgress] = useState(0);
  const [activeId, setActiveId] = useState('sky');
  const [overDark, setOverDark] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      setProgress(Math.min(1, Math.max(0, window.scrollY / max)));

      const probe = window.innerHeight * 0.48;
      for (let i = SECTIONS.length - 1; i >= 0; i--) {
        const el = document.getElementById(SECTIONS[i].id);
        if (el && el.getBoundingClientRect().top <= probe) {
          setActiveId(SECTIONS[i].id);
          break;
        }
      }

      const footer = document.querySelector('footer');
      if (footer) {
        const rect = footer.getBoundingClientRect();
        setOverDark(rect.top < window.innerHeight * 0.56);
      }
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <aside
      aria-label="Page sections"
      className="fixed right-3 xl:right-5 top-1/2 -translate-y-1/2 z-30 hidden xl:flex flex-col items-end gap-4 group"
    >
      <div className="relative flex flex-col items-end gap-3.5 pr-4">
        {/* Continuous vertical altitude hair */}
        <div
          aria-hidden="true"
          className={`absolute right-[5px] top-1 bottom-1 w-px transition-colors duration-300 ${
            overDark ? 'bg-[#fbf8f1]/28' : 'bg-[#133422]/18'
          }`}
        />
        {/* Tiny traveling ladybug indicator */}
        <div
          aria-hidden="true"
          className={`absolute right-0 w-[11px] h-[11px] rounded-full bg-[#df362b] border-[1.5px] shadow-sm transition-colors duration-300 ${
            overDark ? 'border-[#fbf8f1]' : 'border-[#133422]'
          }`}
          style={{
            top: `calc(${(progress * 100).toFixed(1)}% - 5px)`,
          }}
        >
          <span className="block w-[2px] h-[2px] rounded-full bg-[#133422] absolute left-[2px] top-[3px]" />
          <span className="block w-[2px] h-[2px] rounded-full bg-[#133422] absolute right-[2px] top-[3px]" />
        </div>

        {SECTIONS.map((s) => {
          const isActive = activeId === s.id;
          return (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="flex items-center gap-2.5 py-0.5 text-right transition-opacity duration-200"
            >
              <span
                className={`text-[0.66rem] uppercase tracking-[0.16em] font-medium transition-all duration-300 opacity-0 translate-x-2 group-hover:translate-x-0 ${
                  overDark
                    ? isActive
                      ? 'text-[#fbf8f1] group-hover:opacity-100'
                      : 'text-[#fbf8f1]/75 group-hover:opacity-80'
                    : isActive
                      ? 'text-[#133422] group-hover:opacity-100'
                      : 'text-[#133422]/70 group-hover:opacity-80'
                }`}
              >
                {s.label}
              </span>
              <span
                className={`block h-px transition-all duration-300 ${
                  overDark
                    ? isActive
                      ? 'w-3 bg-[#fbf8f1]'
                      : 'w-1.5 bg-[#fbf8f1]/40 group-hover:w-2.5'
                    : isActive
                      ? 'w-3 bg-[#133422]'
                      : 'w-1.5 bg-[#133422]/30 group-hover:w-2.5'
                }`}
              />
            </a>
          );
        })}
      </div>
    </aside>
  );
}
