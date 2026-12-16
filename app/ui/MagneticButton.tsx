'use client';

import { useEffect, useRef, type ReactNode } from 'react';

type MagneticVariant = 'ink' | 'ghost' | 'seal' | 'light';

type MagneticButtonProps = {
  href?: string;
  onClick?: () => void;
  children: ReactNode;
  variant?: MagneticVariant;
  strength?: number;
  className?: string;
  target?: string;
  rel?: string;
  ariaLabel?: string;
};

export default function MagneticButton({
  href,
  onClick,
  children,
  variant = 'ink',
  strength = 0.34,
  className = '',
  target,
  rel,
  ariaLabel,
}: MagneticButtonProps) {
  const outerRef = useRef<HTMLElement | null>(null);
  const innerRef = useRef<HTMLSpanElement | null>(null);
  const stateRef = useRef({
    tx: 0,
    ty: 0,
    x: 0,
    y: 0,
    vx: 0,
    vy: 0,
    ix: 0,
    iy: 0,
    active: false,
    raf: 0,
  });

  useEffect(() => {
    const s = stateRef.current;
    return () => {
      if (s.raf) window.cancelAnimationFrame(s.raf);
    };
  }, []);

  const animate = () => {
    const s = stateRef.current;
    const outer = outerRef.current;
    const inner = innerRef.current;
    if (!outer) {
      s.raf = 0;
      return;
    }

    // Damped spring physics
    const stiffness = s.active ? 0.16 : 0.1;
    const damping = s.active ? 0.72 : 0.68;

    s.vx = (s.vx + (s.tx - s.x) * stiffness) * damping;
    s.vy = (s.vy + (s.ty - s.y) * stiffness) * damping;
    s.x += s.vx;
    s.y += s.vy;

    // Inner content glides slightly further for tactile dual-layer depth
    s.ix += (s.tx * 0.42 - s.ix) * 0.16;
    s.iy += (s.ty * 0.42 - s.iy) * 0.16;

    outer.style.transform = `translate3d(${s.x.toFixed(2)}px, ${s.y.toFixed(2)}px, 0)`;
    if (inner) {
      inner.style.transform = `translate3d(${s.ix.toFixed(2)}px, ${s.iy.toFixed(2)}px, 0)`;
    }

    const settled =
      !s.active &&
      Math.abs(s.x) < 0.08 &&
      Math.abs(s.y) < 0.08 &&
      Math.abs(s.vx) < 0.05 &&
      Math.abs(s.vy) < 0.05;

    if (settled) {
      s.x = 0;
      s.y = 0;
      s.vx = 0;
      s.vy = 0;
      s.ix = 0;
      s.iy = 0;
      outer.style.transform = 'translate3d(0, 0, 0)';
      if (inner) inner.style.transform = 'translate3d(0, 0, 0)';
      s.raf = 0;
      return;
    }

    s.raf = window.requestAnimationFrame(animate);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType === 'touch') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const el = outerRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const relX = e.clientX - rect.left;
    const relY = e.clientY - rect.top;

    el.style.setProperty('--mx', `${relX.toFixed(1)}px`);
    el.style.setProperty('--my', `${relY.toFixed(1)}px`);

    const dx = relX - rect.width / 2;
    const dy = relY - rect.height / 2;

    const s = stateRef.current;
    s.active = true;
    s.tx = Math.max(-28, Math.min(28, dx * strength));
    s.ty = Math.max(-22, Math.min(22, dy * strength));

    if (!s.raf) {
      s.raf = window.requestAnimationFrame(animate);
    }
  };

  const handlePointerLeave = () => {
    const s = stateRef.current;
    s.active = false;
    s.tx = 0;
    s.ty = 0;
    if (!s.raf) {
      s.raf = window.requestAnimationFrame(animate);
    }
  };

  const variantClasses: Record<MagneticVariant, string> = {
    ink:
      'px-7 py-4 text-[0.95rem] font-medium tracking-[-0.01em] bg-[#133422] text-[#fbf8f1] border border-[#133422] rounded-[2px] transition-colors duration-300 hover:border-[#df362b]',
    ghost:
      'px-7 py-4 text-[0.95rem] font-medium tracking-[-0.01em] bg-transparent text-[#133422] border border-[#133422]/35 rounded-[2px] transition-colors duration-300 hover:text-[#fbf8f1] hover:border-[#133422]',
    light:
      'px-7 py-4 text-[0.95rem] font-medium tracking-[-0.01em] bg-transparent text-[#fbf8f1] border border-[#fbf8f1]/45 rounded-[2px] transition-colors duration-300 hover:text-[#133422] hover:border-[#fbf8f1]',
    seal:
      'w-[126px] h-[126px] sm:w-[138px] sm:h-[138px] rounded-full bg-[#133422] text-[#fbf8f1] transition-colors duration-300 text-center',
  };

  const bloomColor: Record<MagneticVariant, string> = {
    ink: 'bg-[#df362b]',
    ghost: 'bg-[#133422]',
    light: 'bg-[#fbf8f1]',
    seal: 'bg-[#df362b]',
  };

  const sharedProps = {
    onPointerMove: handlePointerMove,
    onPointerLeave: handlePointerLeave,
    className: `magnetic-btn ${variantClasses[variant]} ${className}`,
    'aria-label': ariaLabel,
  };

  const content = (
    <>
      <span aria-hidden="true" className={`magnetic-btn__bloom ${bloomColor[variant]}`} />
      {variant === 'seal' && (
        <svg
          aria-hidden="true"
          viewBox="0 0 140 140"
          className="seal-ring pointer-events-none absolute inset-[6px] w-[calc(100%-12px)] h-[calc(100%-12px)] z-[1]"
        >
          <circle
            cx="70"
            cy="70"
            r="63"
            fill="none"
            stroke="rgba(251, 248, 241, 0.42)"
            strokeWidth="2"
            strokeDasharray="2 9"
            strokeLinecap="round"
          />
        </svg>
      )}
      <span ref={innerRef} className="magnetic-btn__inner">
        {children}
      </span>
    </>
  );

  if (href) {
    return (
      <a
        ref={(el) => {
          outerRef.current = el;
        }}
        href={href}
        target={target}
        rel={rel}
        {...sharedProps}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      ref={(el) => {
        outerRef.current = el;
      }}
      type="button"
      onClick={onClick}
      {...sharedProps}
    >
      {content}
    </button>
  );
}
