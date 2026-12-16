'use client';

import { useEffect, useRef } from 'react';

export default function MeadowHorizon() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const backHillRef = useRef<SVGPathElement>(null);
  const midHillRef = useRef<SVGPathElement>(null);
  const bugRef = useRef<SVGGElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const wrap = wrapRef.current;
    if (!wrap) return;

    let raf = 0;
    let cur = 0;

    const tick = () => {
      const rect = wrap.getBoundingClientRect();
      const vh = window.innerHeight;
      const visible = Math.max(0, Math.min(1, (vh - rect.top) / (vh * 0.9)));
      cur += (visible - cur) * 0.08;

      if (backHillRef.current) {
        backHillRef.current.style.transform = `translate3d(0, ${((1 - cur) * 34).toFixed(1)}px, 0)`;
      }
      if (midHillRef.current) {
        midHillRef.current.style.transform = `translate3d(0, ${((1 - cur) * 18).toFixed(1)}px, 0)`;
      }
      if (bugRef.current) {
        const slide = (1 - cur) * 28;
        bugRef.current.style.transform = `translate3d(${slide.toFixed(1)}px, ${(slide * 0.35).toFixed(1)}px, 0) rotate(${(-12 + cur * 10).toFixed(1)}deg)`;
      }
      raf = window.requestAnimationFrame(tick);
    };

    raf = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(raf);
  }, []);

  return (
    <div ref={wrapRef} aria-hidden="true" className="relative w-full overflow-hidden leading-none pointer-events-none select-none">
      <svg
        viewBox="0 0 1440 220"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        className="w-full h-[110px] sm:h-[160px] md:h-[205px] block"
      >
        {/* Distant sunlit sage hill */}
        <path
          ref={backHillRef}
          d="M0 150C240 65 480 58 760 116C1010 168 1240 122 1440 76V220H0V150Z"
          fill="#85B64C"
          opacity="0.52"
        />
        {/* Mid lush meadow hill (nodding to Youth Link-Up poster) */}
        <path
          ref={midHillRef}
          d="M0 126C290 180 580 74 920 118C1170 150 1320 112 1440 94V220H0V126Z"
          fill="#55872C"
          opacity="0.72"
        />
        {/* Deep botanical forest foreground */}
        <path
          d="M0 162C340 118 680 184 1040 142C1230 120 1350 132 1440 146V220H0V162Z"
          fill="#133422"
        />
        {/* Tiny sculpted ladybug resting on the right meadow ridge */}
        <g ref={bugRef} style={{ transformOrigin: '1155px 134px' }}>
          <ellipse cx="1155" cy="134" rx="10" ry="7.5" fill="#DF362B" />
          <path d="M1145 134C1145 130 1148 127 1152 127V141C1148 141 1145 138 1145 134Z" fill="#18201B" />
          <line x1="1152" y1="134" x2="1165" y2="134" stroke="#18201B" strokeWidth="1.2" />
          <circle cx="1156" cy="131" r="1.4" fill="#18201B" />
          <circle cx="1160.5" cy="132" r="1.2" fill="#18201B" />
          <circle cx="1157" cy="137" r="1.4" fill="#18201B" />
          <path d="M1146 131L1142 128" stroke="#18201B" strokeWidth="1.1" strokeLinecap="round" />
          <path d="M1146 137L1142 139" stroke="#18201B" strokeWidth="1.1" strokeLinecap="round" />
        </g>
      </svg>
    </div>
  );
}
