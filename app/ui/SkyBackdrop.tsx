'use client';

import { useEffect, useRef } from 'react';

type CloudSpec = {
  id: string;
  layer: 'far' | 'mid' | 'near';
  top: string;
  left: string;
  width: string;
  opacity: number;
  variant: 0 | 1 | 2;
  driftDuration: string;
  driftDelay: string;
  reverse?: boolean;
  partX?: number; // horizontal parting multiplier on scroll
};

const CLOUDS: CloudSpec[] = [
  // Far misty clouds
  {
    id: 'far-1',
    layer: 'far',
    top: '6%',
    left: '26%',
    width: 'clamp(14rem, 24vw, 24rem)',
    opacity: 0.56,
    variant: 1,
    driftDuration: '34s',
    driftDelay: '-5s',
    partX: -0.15,
  },
  {
    id: 'far-2',
    layer: 'far',
    top: '28%',
    left: '62%',
    width: 'clamp(16rem, 28vw, 27rem)',
    opacity: 0.48,
    variant: 0,
    driftDuration: '38s',
    driftDelay: '-14s',
    reverse: true,
    partX: 0.18,
  },
  {
    id: 'far-3',
    layer: 'far',
    top: '64%',
    left: '8%',
    width: 'clamp(18rem, 30vw, 29rem)',
    opacity: 0.5,
    variant: 2,
    driftDuration: '36s',
    driftDelay: '-9s',
    partX: -0.12,
  },
  // Mid clouds — sculptural storybook silhouettes echoing the YHN poster
  {
    id: 'mid-1',
    layer: 'mid',
    top: '3%',
    left: '-7%',
    width: 'clamp(16rem, 26vw, 26rem)',
    opacity: 0.9,
    variant: 0,
    driftDuration: '28s',
    driftDelay: '-3s',
    partX: -0.45,
  },
  {
    id: 'mid-2',
    layer: 'mid',
    top: '10%',
    left: '73%',
    width: 'clamp(17rem, 27vw, 27rem)',
    opacity: 0.92,
    variant: 2,
    driftDuration: '31s',
    driftDelay: '-11s',
    reverse: true,
    partX: 0.5,
  },
  {
    id: 'mid-3',
    layer: 'mid',
    top: '44%',
    left: '-9%',
    width: 'clamp(18rem, 28vw, 28rem)',
    opacity: 0.84,
    variant: 1,
    driftDuration: '29s',
    driftDelay: '-7s',
    partX: -0.35,
  },
  {
    id: 'mid-4',
    layer: 'mid',
    top: '52%',
    left: '76%',
    width: 'clamp(15rem, 23vw, 23rem)',
    opacity: 0.86,
    variant: 0,
    driftDuration: '27s',
    driftDelay: '-16s',
    reverse: true,
    partX: 0.4,
  },
  {
    id: 'mid-5',
    layer: 'mid',
    top: '82%',
    left: '16%',
    width: 'clamp(17rem, 26vw, 26rem)',
    opacity: 0.78,
    variant: 2,
    driftDuration: '32s',
    driftDelay: '-19s',
    partX: -0.25,
  },
  // Near foreground clouds — fastest scroll parallax, gentle parting
  {
    id: 'near-1',
    layer: 'near',
    top: '22%',
    left: '78%',
    width: 'clamp(14rem, 22vw, 22rem)',
    opacity: 0.96,
    variant: 1,
    driftDuration: '23s',
    driftDelay: '-4s',
    reverse: true,
    partX: 0.75,
  },
  {
    id: 'near-2',
    layer: 'near',
    top: '68%',
    left: '-6%',
    width: 'clamp(16rem, 25vw, 25rem)',
    opacity: 0.94,
    variant: 0,
    driftDuration: '25s',
    driftDelay: '-12s',
    partX: -0.65,
  },
  {
    id: 'near-3',
    layer: 'near',
    top: '88%',
    left: '68%',
    width: 'clamp(18rem, 28vw, 28rem)',
    opacity: 0.92,
    variant: 1,
    driftDuration: '24s',
    driftDelay: '-8s',
    reverse: true,
    partX: 0.55,
  },
];

function CloudSvg({ variant }: { variant: 0 | 1 | 2 }) {
  if (variant === 0) {
    return (
      <svg viewBox="0 0 360 185" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto">
        <path
          d="M66 154C34 154 12 135 12 108C12 84 30 66 55 64C62 34 90 12 124 12C155 12 182 30 192 55C201 47 214 42 229 42C261 42 287 65 291 95C322 97 348 117 348 142C348 150 344 154 334 154H66Z"
          fill="white"
        />
        {/* Illustrated cerulean inner crease arcs echoing YHN poster clouds */}
        <path
          d="M54 146C76 146 95 142 118 144C144 146 168 140 195 144C231 149 275 144 316 146"
          stroke="#BEE6FB"
          strokeWidth="6"
          strokeLinecap="round"
          opacity="0.72"
        />
        <path
          d="M90 88C98 73 116 65 134 69"
          stroke="#CBEBFB"
          strokeWidth="5"
          strokeLinecap="round"
          opacity="0.65"
        />
        <path
          d="M204 82C214 70 233 66 248 73"
          stroke="#CBEBFB"
          strokeWidth="4.5"
          strokeLinecap="round"
          opacity="0.58"
        />
      </svg>
    );
  }
  if (variant === 1) {
    return (
      <svg viewBox="0 0 390 175" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto">
        <path
          d="M52 148C25 148 8 131 8 109C8 88 24 72 47 71C53 45 77 27 107 27C123 27 137 32 148 41C161 19 187 6 216 6C256 6 289 34 294 71C302 68 311 66 320 66C355 66 382 91 382 121C382 138 369 148 349 148H52Z"
          fill="white"
        />
        <path
          d="M48 140C92 141 139 134 189 138C241 142 296 136 346 140"
          stroke="#C2E8FC"
          strokeWidth="6"
          strokeLinecap="round"
          opacity="0.68"
        />
        <path
          d="M180 62C194 45 219 40 239 48"
          stroke="#D0EEFD"
          strokeWidth="5"
          strokeLinecap="round"
          opacity="0.62"
        />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 340 180" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto">
      <path
        d="M58 152C28 152 10 133 10 108C10 86 26 68 50 66C61 36 91 16 126 16C151 16 173 27 187 44C198 35 213 30 229 30C264 30 293 56 297 89C318 94 332 111 332 131C332 144 321 152 304 152H58Z"
        fill="white"
      />
      <path
        d="M52 143C105 144 152 138 205 142C247 145 280 140 306 143"
        stroke="#BEE6FB"
        strokeWidth="5.5"
        strokeLinecap="round"
        opacity="0.7"
      />
      <path
        d="M110 74C121 58 141 53 158 60"
        stroke="#CDECFD"
        strokeWidth="4.5"
        strokeLinecap="round"
        opacity="0.62"
      />
    </svg>
  );
}

export default function SkyBackdrop() {
  const warmthRef = useRef<HTMLDivElement>(null);
  const sunRef = useRef<HTMLDivElement>(null);
  const farRef = useRef<HTMLDivElement>(null);
  const midRef = useRef<HTMLDivElement>(null);
  const nearRef = useRef<HTMLDivElement>(null);
  const cloudRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    let rafId = 0;
    let currentY = window.scrollY;
    let targetY = window.scrollY;
    let pointerX = 0;
    let pointerY = 0;
    let currentPX = 0;
    let currentPY = 0;

    const onScroll = () => {
      targetY = window.scrollY;
    };

    const onPointerMove = (e: PointerEvent) => {
      pointerX = (e.clientX / window.innerWidth - 0.5) * 2;
      pointerY = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const tick = () => {
      currentY += (targetY - currentY) * 0.08;
      currentPX += (pointerX - currentPX) * 0.05;
      currentPY += (pointerY - currentPY) * 0.05;

      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const progress = Math.min(1, Math.max(0, currentY / maxScroll));

      // Gradually warm the sky from crisp morning cerulean into sunlit cream-blue air
      if (warmthRef.current) {
        const warmth = Math.min(1, Math.max(0, (progress - 0.08) / 0.62));
        warmthRef.current.style.opacity = warmth.toFixed(3);
      }

      if (sunRef.current) {
        const sunY = -progress * 110 + currentPY * 12;
        const sunX = -progress * 70 + currentPX * 16;
        sunRef.current.style.transform = `translate3d(${sunX.toFixed(1)}px, ${sunY.toFixed(1)}px, 0)`;
      }

      // Multi-depth vertical scroll + gentle pointer parallax
      if (farRef.current) {
        farRef.current.style.transform = `translate3d(${(currentPX * 10).toFixed(1)}px, ${(-progress * 110 + currentPY * 6).toFixed(1)}px, 0)`;
      }
      if (midRef.current) {
        midRef.current.style.transform = `translate3d(${(currentPX * 20).toFixed(1)}px, ${(-progress * 240 + currentPY * 12).toFixed(1)}px, 0)`;
      }
      if (nearRef.current) {
        nearRef.current.style.transform = `translate3d(${(currentPX * 34).toFixed(1)}px, ${(-progress * 390 + currentPY * 18).toFixed(1)}px, 0)`;
      }

      // Individual horizontal parting as you descend through the clouds
      CLOUDS.forEach((cloud, idx) => {
        const el = cloudRefs.current[idx];
        if (!el || !cloud.partX) return;
        const driftX = progress * 150 * cloud.partX;
        el.style.transform = `translate3d(${driftX.toFixed(1)}px, 0, 0)`;
      });

      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pointermove', onPointerMove);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  const renderLayer = (layer: CloudSpec['layer'], ref: React.RefObject<HTMLDivElement | null>) => (
    <div ref={ref} className="sky-cloud-layer">
      {CLOUDS.map((cloud, idx) => {
        if (cloud.layer !== layer) return null;
        return (
          <div
            key={cloud.id}
            ref={(el) => {
              cloudRefs.current[idx] = el;
            }}
            className={`sky-cloud sky-cloud--${layer}`}
            style={{
              top: cloud.top,
              left: cloud.left,
              width: cloud.width,
              opacity: cloud.opacity,
            }}
          >
            <span
              className={`sky-cloud__drift ${cloud.reverse ? 'sky-cloud__drift--reverse' : ''}`}
              style={
                {
                  '--drift-dur': cloud.driftDuration,
                  '--drift-delay': cloud.driftDelay,
                } as React.CSSProperties
              }
            >
              <CloudSvg variant={cloud.variant} />
            </span>
          </div>
        );
      })}
    </div>
  );

  return (
    <div className="sky-canvas" aria-hidden="true">
      <div ref={warmthRef} className="sky-canvas__warmth" />
      <div ref={sunRef} className="sky-canvas__sun" />
      {renderLayer('far', farRef)}
      {renderLayer('mid', midRef)}
      {renderLayer('near', nearRef)}
      <div className="sky-canvas__grain" />
    </div>
  );
}
