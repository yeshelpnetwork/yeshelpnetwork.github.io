'use client';

import { useEffect, useRef, useState } from 'react';
import { INSTAGRAM_URL, STARTSOMEGOOD_URL } from '../site';

export type GatheringItem = {
  id: string;
  date: string;
  title: string;
  place: string;
  partner: string;
  story: string;
  href: string;
  linkLabel: string;
  image: string;
  imageAlt: string;
  imagePos?: string;
};

export const GATHERINGS: GatheringItem[] = [
  {
    id: 'carrying-generations',
    date: 'Dec 2026',
    title: 'Carrying Generations',
    place: 'Parramatta · Western Sydney',
    partner: 'Pitch for Good Parramatta · StartSomeGood',
    story:
      'Two creative workshops and an art celebration night for young multicultural women and girls (16–25) to paint, collage, journal, and stand proudly beside their own stories.',
    href: STARTSOMEGOOD_URL,
    linkLabel: 'Read the campaign story',
    image: '/images/ig-carrying-generations.jpg',
    imageAlt: 'A’ishah presenting Carrying Generations on stage at Pitch for Good Parramatta',
    imagePos: 'center 25%',
  },
  {
    id: 'codesign-phive',
    date: 'Nov 2026',
    title: 'Multicultural Youth Wellbeing Co-Design',
    place: 'PHIVE, Parramatta Square',
    partner: '@educaidau · @beingmentalhealthconsumers',
    story:
      'A paid co-design session bringing young people aged 16–30 from diverse backgrounds together to shape youth mental health policy and community outreach.',
    href: 'https://www.instagram.com/yeshelpnetwork/p/Dfie_nxSBVs/',
    linkLabel: 'See the post on Instagram',
    image: '/images/workshop-phive.jpg',
    imageAlt: 'Young women and facilitators in a sunlit workshop room at PHIVE Parramatta',
    imagePos: 'center 35%',
  },
  {
    id: 'movers-makers',
    date: 'Oct 2026',
    title: 'Who Gets to Be an Artist? · Movers & Makers',
    place: 'Parramatta Artists Studios',
    partner: '@parramattaartistsstudios · @emmanuel.asante.art',
    story:
      'Youth panel exploring lived experiences of claiming creative space — followed by a hands-on coffee art workshop.',
    href: 'https://www.instagram.com/yeshelpnetwork/p/DfEDW6LkmX_/',
    linkLabel: 'See the post on Instagram',
    image: '/images/ig-movers-makers.jpg',
    imageAlt: 'Movers and Makers poster for Parramatta Artists Studios',
    imagePos: 'center center',
  },
  {
    id: 'comic-workshop',
    date: 'Oct 2026',
    title: 'Storytelling & Mental Health Mini-Comics',
    place: 'Launch Pad, Western Sydney University',
    partner: '@inarchie · Mental Health Month',
    story:
      'Turning personal moments and resilience into mini-comics — no drawing experience needed, just a room where wellbeing feels creative and human.',
    href: 'https://www.instagram.com/inarchie/reel/DesSSVJSfvg/',
    linkLabel: 'Watch the reel on Instagram',
    image: '/images/insight-integrational-trauma.png',
    imageAlt: 'Hand-drawn floral wellbeing artwork by Yes Help Network',
    imagePos: 'center center',
  },
  {
    id: 'stories-we-keep',
    date: 'Jul – Aug 2026',
    title: 'Stories We Keep',
    place: 'headspace Parramatta & Castle Hill',
    partner: '@headspaceparramatta · headspace Castle Hill',
    story:
      'Evenings of journaling, scrapbooking, and guided reflection where 16–25 year olds built a handmade keepsake honouring their growth and strength.',
    href: 'https://www.instagram.com/yeshelpnetwork/p/Dbo8b61pgy-/',
    linkLabel: 'See the post on Instagram',
    image: '/images/workshop-scrapbook.jpg',
    imageAlt: 'Young people smiling and holding up handmade scrapbooks at headspace workshop',
    imagePos: 'center 60%',
  },
  {
    id: 'youth-week',
    date: 'Apr 2026',
    title: 'Youth Link-Up: Dream. Dare. Do.',
    place: 'Launch Pad, Parramatta',
    partner: 'NSW Youth Week · City of Parramatta',
    story:
      'Coffee art, free food, and empowering circles bringing Western Sydney youth together around the Youth Week theme Dream. Dare. Do.',
    href: 'https://www.instagram.com/yeshalinanutshell/p/DXjKj_rkVL7/',
    linkLabel: 'See the Youth Week recap',
    image: '/images/ig-youth-week.jpg',
    imageAlt: 'Youth Week participants standing in front of the Yes Help Network cloud banner',
    imagePos: 'center 35%',
  },
  {
    id: 'speed-friending',
    date: 'Oct 2025',
    title: 'World Mental Health Day: Speed Friending',
    place: 'Parramatta',
    partner: '@headspaceparramatta',
    story:
      'An interactive afternoon for ages 12–17 and 18–25 to meet new faces, share a laugh, and leave feeling genuinely connected.',
    href: INSTAGRAM_URL,
    linkLabel: 'Follow on Instagram',
    image: '/images/workshop-headspace.jpg',
    imageAlt: 'Community members smiling around the table at headspace Parramatta',
    imagePos: 'center 55%',
  },
];

export default function GatheringsIndex() {
  const [openId, setOpenId] = useState<string | null>('carrying-generations');
  const [hovered, setHovered] = useState<GatheringItem | null>(null);
  const floatRef = useRef<HTMLDivElement>(null);
  const pointer = useRef({ tx: 0, ty: 0, x: 0, y: 0, lastX: 0, tilt: 0, raf: 0, active: false });

  useEffect(() => {
    const p = pointer.current;
    return () => {
      if (p.raf) window.cancelAnimationFrame(p.raf);
    };
  }, []);

  const animateFloat = () => {
    const p = pointer.current;
    const el = floatRef.current;
    if (!el) {
      p.raf = 0;
      return;
    }

    const dx = p.tx - p.x;
    p.x += dx * 0.14;
    p.y += (p.ty - p.y) * 0.14;

    const targetTilt = Math.max(-7, Math.min(7, dx * 0.12));
    p.tilt += (targetTilt - p.tilt) * 0.16;

    el.style.transform = `translate3d(${p.x.toFixed(1)}px, ${p.y.toFixed(1)}px, 0) rotate(${p.tilt.toFixed(2)}deg)`;

    if (!p.active && Math.abs(dx) < 0.2 && Math.abs(p.ty - p.y) < 0.2) {
      p.raf = 0;
      return;
    }
    p.raf = window.requestAnimationFrame(animateFloat);
  };

  const handleContainerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch') return;
    const p = pointer.current;
    p.tx = e.clientX + 28;
    p.ty = e.clientY - 125;
    if (!p.active) {
      p.x = p.tx;
      p.y = p.ty;
      p.active = true;
    }
    if (!p.raf) {
      p.raf = window.requestAnimationFrame(animateFloat);
    }
  };

  const handleContainerLeave = () => {
    pointer.current.active = false;
    setHovered(null);
  };

  const showFloat = Boolean(hovered && hovered.id !== openId);

  return (
    <div
      className="relative"
      onPointerMove={handleContainerMove}
      onPointerLeave={handleContainerLeave}
    >
      {/* Spring-following floating photo preview on desktop hover (collapsed rows only) */}
      <div
        ref={floatRef}
        aria-hidden="true"
        className={`pointer-events-none fixed left-0 top-0 z-40 hidden lg:block w-[265px] aspect-[4/3] overflow-hidden transition-opacity duration-250 ${
          showFloat
            ? 'opacity-100 shadow-[0_28px_60px_-18px_rgba(19,52,34,0.34)]'
            : 'opacity-0 shadow-none'
        }`}
      >
        {showFloat && hovered && (
          <img
            key={hovered.id}
            src={hovered.image}
            alt=""
            className="w-full h-full object-cover"
            style={{ objectPosition: hovered.imagePos ?? 'center' }}
          />
        )}
      </div>

      <div role="list" className="w-full">
        {GATHERINGS.map((item) => {
          const isOpen = openId === item.id;
          return (
            <article
              key={item.id}
              role="listitem"
              data-active={isOpen}
              onMouseEnter={() => setHovered(isOpen ? null : item)}
              onMouseLeave={() => setHovered((curr) => (curr?.id === item.id ? null : curr))}
              className="ledger-row"
            >
              <button
                type="button"
                onClick={() => setOpenId(isOpen ? null : item.id)}
                aria-expanded={isOpen}
                className="w-full text-left py-6 sm:py-7 px-3 sm:px-5 grid grid-cols-1 md:grid-cols-[130px_1fr_auto] items-baseline gap-2 md:gap-8 cursor-pointer bg-transparent border-0"
              >
                <span className="text-[0.76rem] uppercase tracking-[0.16em] text-[#2e513e]/80 font-medium">
                  {item.date}
                </span>

                <div className="min-w-0">
                  <h3 className="font-serif-display text-[clamp(1.35rem,2.4vw,2rem)] leading-[1.16] font-normal tracking-[-0.02em] text-[#133422]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-[0.88rem] text-[#2e513e]/85">
                    {item.place}
                    <span className="mx-2 text-[#133422]/30">·</span>
                    <span className="text-[#2e513e]/70">{item.partner}</span>
                  </p>
                </div>

                <span
                  aria-hidden="true"
                  className="hidden md:inline-flex items-center justify-center w-8 h-8 text-[#133422]/70 transition-transform duration-300"
                  style={{ transform: isOpen ? 'rotate(45deg)' : 'rotate(0deg)' }}
                >
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path d="M8 1V15M1 8H15" stroke="currentColor" strokeWidth="1.4" />
                  </svg>
                </span>
              </button>

              <div
                className="grid transition-[grid-template-rows,opacity] duration-500 ease-out"
                style={{
                  gridTemplateRows: isOpen ? '1fr' : '0fr',
                  opacity: isOpen ? 1 : 0,
                }}
              >
                <div className="overflow-hidden">
                  <div className="px-3 sm:px-5 pb-7 pt-1 grid grid-cols-1 md:grid-cols-[130px_1fr_240px] gap-5 md:gap-8 items-start">
                    <div className="hidden md:block" />
                    <div className="max-w-[52ch]">
                      <p className="text-[0.98rem] leading-[1.68] text-[#133422]/85">
                        {item.story}
                      </p>
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer nofollow"
                        className="mt-4 inline-flex items-center gap-2 text-[0.88rem] font-medium text-[#df362b] hover:text-[#133422] transition-colors duration-200 group/link"
                      >
                        <span className="border-b border-current pb-0.5">{item.linkLabel}</span>
                        <span
                          aria-hidden="true"
                          className="transition-transform duration-200 group-hover/link:translate-x-1"
                        >
                          →
                        </span>
                      </a>
                    </div>
                    <div className="photo-canvas aspect-[4/3] w-full max-w-[260px]">
                      <img
                        src={item.image}
                        alt={item.imageAlt}
                        loading="lazy"
                        className="w-full h-full object-cover"
                        style={{ objectPosition: item.imagePos ?? 'center' }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
