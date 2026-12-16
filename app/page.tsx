import Script from 'next/script';
import type { Metadata } from 'next';
import {
  BRAND_LOCKUP_URL,
  FOUNDER_LINKEDIN_URL,
  FOUNDER_SAME_AS,
  INSTAGRAM_URL,
  LINKEDIN_COMPANY_URL,
  LOCAL_BUSINESS_ID,
  LOGO_URL,
  ORGANIZATION_ID,
  ORGANIZATION_SAME_AS,
  SITE_URL,
  STARTSOMEGOOD_URL,
  WEBSITE_ID,
} from './site';
import MagneticButton from './ui/MagneticButton';
import {
  HorizontalPhotoDrift,
  KineticRibbon,
  ParallaxFrame,
  RevealFade,
  RevealLine,
  ScrollCompass,
  type MomentPhoto,
} from './ui/ScrollChoreography';
import GatheringsIndex from './ui/GatheringsIndex';
import MeadowHorizon from './ui/MeadowHorizon';
import LadybugMark from './ui/LadybugMark';

export const metadata: Metadata = {
  title: 'Yes Help Network — Breaking cycles. Ending stigma. Growing together.',
  description:
    'Culturally safe spaces for young people in Western Sydney — real conversations, creative workshops, and community led by Yeshal Mansoor.',
  alternates: { canonical: '/' },
};

const MOMENTS: MomentPhoto[] = [
  {
    src: '/images/workshop-phive.jpg',
    alt: 'Young multicultural women and facilitators in a sunlit workshop at PHIVE Parramatta',
    caption: 'Shaping wellbeing together',
    where: 'PHIVE · Parramatta',
    aspect: '4 / 5',
    offsetY: '-14px',
  },
  {
    src: '/images/hero-group.png',
    alt: 'Young people smiling and flashing peace signs at a personal empowerment session',
    caption: 'Put yourself out there',
    where: 'Western Sydney',
    aspect: '4 / 3',
    offsetY: '18px',
    objectPosition: 'center 35%',
  },
  {
    src: '/images/workshop-scrapbook.jpg',
    alt: 'Participants smiling and holding up handmade scrapbooks and collages',
    caption: 'Stories we keep',
    where: 'headspace Castle Hill',
    aspect: '1 / 1',
    offsetY: '-8px',
    objectPosition: 'center 62%',
  },
  {
    src: '/images/ig-carrying-generations.jpg',
    alt: 'Facilitator presenting Carrying Generations on stage at Pitch for Good Parramatta',
    caption: 'Bringing the vision to the stage',
    where: 'Pitch for Good',
    aspect: '16 / 10',
    offsetY: '24px',
    objectPosition: 'center 22%',
  },
  {
    src: '/images/workshop-headspace.jpg',
    alt: 'Young people gathered around a table smiling during a headspace Parramatta session',
    caption: 'Rooms full of laughs',
    where: 'headspace Parramatta',
    aspect: '4 / 4',
    offsetY: '-16px',
    objectPosition: 'center 58%',
  },
  {
    src: '/images/youth-week-workshop.jpg',
    alt: 'Young people drawing together around a table beside a Yes Help Network welcome whiteboard',
    caption: 'Post your dream, dare, do',
    where: 'Launch Pad · WSU',
    aspect: '3 / 4',
    offsetY: '10px',
    objectPosition: 'center 60%',
  },
];

const THREE_BEATS = [
  {
    num: '01',
    title: 'Creative workshops',
    line: 'Paint, collage, mini-comics, coffee art, and journaling. All materials provided — zero art experience needed.',
  },
  {
    num: '02',
    title: 'Safe conversations',
    line: 'Confidence, culture, intergenerational trauma, boundaries, and knowing where to go when life gets heavy.',
  },
  {
    num: '03',
    title: 'Community & celebration',
    line: 'Youth link-ups, panels, co-design, and nights where young people stand proudly beside their own work.',
  },
];

export default function HomePage() {
  const currentYear = new Date().getFullYear();

  return (
    <div className="relative">
      {/* Preserved JSON-LD Structured Data */}
      <Script
        id="ld-json-localbusiness"
        type="application/ld+json"
        strategy="beforeInteractive"
      >
        {JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'LocalBusiness',
          name: 'Yes Help Network',
          description:
            'Culturally safe spaces, creative workshops, and real conversations for young people in Western Sydney.',
          url: SITE_URL,
          image: BRAND_LOCKUP_URL,
          logo: LOGO_URL,
          sameAs: ORGANIZATION_SAME_AS,
          address: {
            '@type': 'PostalAddress',
            addressLocality: 'Parramatta',
            addressRegion: 'NSW',
            addressCountry: 'AU',
          },
          foundingDate: '2023',
          '@id': LOCAL_BUSINESS_ID,
          founder: {
            '@type': 'Person',
            name: 'Yeshal Mansoor',
            sameAs: FOUNDER_SAME_AS,
          },
        })}
      </Script>
      <Script id="ld-json-founder" type="application/ld+json" strategy="beforeInteractive">
        {JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'Person',
          name: 'Yeshal Mansoor',
          url: FOUNDER_LINKEDIN_URL,
          jobTitle: 'Founder',
          sameAs: FOUNDER_SAME_AS,
          worksFor: {
            '@type': 'Organization',
            name: 'Yes Help Network',
            '@id': ORGANIZATION_ID,
          },
          knowsAbout: [
            'Youth Empowerment',
            'Community Engagement',
            'Domestic & Family Violence Prevention',
          ],
        })}
      </Script>
      <Script id="ld-json-website" type="application/ld+json" strategy="beforeInteractive">
        {JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'WebSite',
          name: 'Yes Help Network',
          url: SITE_URL,
          description:
            'Breaking cycles. Ending stigma. Culturally safe spaces for young people in Western Sydney.',
          sameAs: ORGANIZATION_SAME_AS,
          '@id': WEBSITE_ID,
        })}
      </Script>
      <Script
        id="ld-json-organization"
        type="application/ld+json"
        strategy="beforeInteractive"
      >
        {JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'NonProfitOrganization',
          name: 'Yes Help Network',
          alternateName: ['YesHelpNetwork', 'YesHelp Network', 'yeshelpnetwork'],
          url: SITE_URL,
          logo: LOGO_URL,
          description:
            'Youth-led community in Western Sydney creating culturally safe spaces through art, storytelling, and wellbeing conversations.',
          foundingDate: '2023',
          '@id': ORGANIZATION_ID,
          areaServed: {
            '@type': 'Place',
            name: 'Parramatta, NSW, Australia',
          },
          sameAs: ORGANIZATION_SAME_AS,
          founder: {
            '@type': 'Person',
            name: 'Yeshal Mansoor',
            sameAs: [FOUNDER_LINKEDIN_URL],
          },
        })}
      </Script>

      {/* Whisper-quiet altitude thread (zero traditional header bar) */}
      <ScrollCompass />

      {/* ═══════════════════════════════════════════════════════════════
          01 · OPEN SKY HERO — NO HEADER, NO BUBBLES, PURE ATMOSPHERE
      ═══════════════════════════════════════════════════════════════ */}
      <section
        id="sky"
        className="relative min-h-[100svh] flex flex-col justify-between px-6 sm:px-10 md:px-14 xl:pr-20 pt-7 sm:pt-9 pb-14 sm:pb-20 max-w-[1340px] mx-auto"
      >
        {/* Quiet floating corner marks — not a navbar, just open-sky coordinates */}
        <div className="flex items-center justify-between gap-4">
          <a
            href="#sky"
            className="inline-flex items-center gap-3 text-[#133422] no-underline group"
          >
            <LadybugMark className="w-11 h-11 sm:w-12 sm:h-12 transition-transform duration-500 group-hover:rotate-[-12deg] group-hover:scale-105" />
            <span className="font-serif-display font-semibold italic tracking-[-0.015em] text-[1.15rem] sm:text-[1.26rem] leading-none">
              Yes Help Network
            </span>
          </a>

          <div className="flex items-center gap-6 text-[0.76rem] uppercase tracking-[0.16em] text-[#133422]/80">
            <span className="hidden sm:inline">Parramatta · Western Sydney</span>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer nofollow"
              className="border-b border-[#133422]/40 pb-0.5 text-[#133422] hover:border-[#df362b] hover:text-[#df362b] transition-colors duration-200"
            >
              @yeshelpnetwork
            </a>
          </div>
        </div>

        {/* Sculptural Display Statement Floating in the Clouds */}
        <div className="my-auto pt-14 sm:pt-20 pb-12 sm:pb-16 grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-10 lg:gap-14 items-end">
          <div>
            <h1 className="font-serif-display font-light text-[#133422] text-[clamp(3.15rem,8.4vw,7.4rem)] leading-[0.94] tracking-[-0.035em] max-w-[14ch]">
              <RevealLine delay={60}>Breaking cycles.</RevealLine>
              <RevealLine delay={170}>Ending stigma.</RevealLine>
              <RevealLine delay={290}>
                <em className="font-light italic text-[#133422]/90">Growing together.</em>
              </RevealLine>
            </h1>

            <RevealFade delay={420} className="mt-8 sm:mt-10 max-w-[46ch]">
              <p className="text-[1.05rem] sm:text-[1.18rem] leading-[1.6] text-[#133422]/85 font-normal">
                Culturally safe spaces across Western Sydney — real conversations, creativity,
                and community where young people feel seen and heard.
              </p>
            </RevealFade>

            <RevealFade delay={540} className="mt-9 sm:mt-11 flex flex-wrap items-center gap-4">
              <MagneticButton href="#gatherings" variant="ink">
                <span>Explore gatherings</span>
                <span aria-hidden="true" className="text-[1.1rem] leading-none">
                  ↓
                </span>
              </MagneticButton>
              <MagneticButton
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer nofollow"
                variant="ghost"
                ariaLabel="Follow @yeshelpnetwork on Instagram (opens in a new tab)"
              >
                <span>Instagram</span>
                <span aria-hidden="true" className="text-[0.95rem]">
                  ↗
                </span>
              </MagneticButton>
            </RevealFade>
          </div>

          {/* Bespoke Rotating Magnetic Sky Seal */}
          <RevealFade delay={620} className="hidden lg:block pb-2">
            <MagneticButton
              href={STARTSOMEGOOD_URL}
              target="_blank"
              rel="noopener noreferrer nofollow"
              variant="seal"
              strength={0.45}
              ariaLabel="Read about Carrying Generations on StartSomeGood (opens in a new tab)"
            >
              <span className="flex flex-col items-center justify-center leading-tight px-3">
                <span className="w-1.5 h-1.5 rounded-full bg-[#df362b] mb-2" aria-hidden="true" />
                <span className="font-serif-display italic text-[0.96rem]">Carrying</span>
                <span className="font-serif-display italic text-[0.96rem]">Generations</span>
                <span className="mt-1.5 text-[0.72rem] uppercase tracking-[0.14em] opacity-75">
                  Story ↗
                </span>
              </span>
            </MagneticButton>
          </RevealFade>
        </div>

        {/* Unboxed Parallax Community Diptych Floating Beneath the Hero Sky */}
        <div className="mt-4 sm:mt-8 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 items-start">
          <ParallaxFrame speed={26} tilt={-1.4} className="md:col-span-7">
            <figure>
              <div className="photo-canvas aspect-[16/11] w-full">
                <img
                  src="/images/ig-youth-week.jpg"
                  alt="Young people smiling together in front of the Yes Help Network sky banner"
                  className="w-full h-full object-cover object-[center_35%]"
                  fetchPriority="high"
                />
              </div>
              <figcaption className="mt-3 flex items-baseline justify-between text-[#133422]">
                <span className="font-hand text-[1.25rem]">
                  Youth Week turnout · Launch Pad, Parramatta
                </span>
                <span className="text-[0.72rem] uppercase tracking-[0.15em] opacity-70">
                  2026
                </span>
              </figcaption>
            </figure>
          </ParallaxFrame>

          <ParallaxFrame speed={64} tilt={1.8} className="md:col-span-5 md:mt-14">
            <figure>
              <div className="photo-canvas aspect-[4/4.3] w-full">
                <img
                  src="/images/youth-week-workshop.jpg"
                  alt="Young people drawing around a table beside a Yes Help Network welcome whiteboard"
                  className="w-full h-full object-cover object-[center_58%]"
                />
              </div>
              <figcaption className="mt-3 flex items-baseline justify-between text-[#133422]">
                <span className="font-hand text-[1.25rem]">
                  “Post your dream, dare, do here”
                </span>
                <span className="text-[0.72rem] uppercase tracking-[0.15em] opacity-70">
                  Art &amp; circles
                </span>
              </figcaption>
            </figure>
          </ParallaxFrame>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          KINETIC SCROLL-SCRUBBED RIBBON
      ═══════════════════════════════════════════════════════════════ */}
      <div className="py-10 sm:py-16 border-y border-[#133422]/10">
        <KineticRibbon
          direction={1}
          phrases={[
            'Culturally safe spaces',
            'Real conversations',
            'Creativity & community',
            'Growing together',
          ]}
        />
        <KineticRibbon
          direction={-1}
          className="opacity-55 -mt-2"
          phrases={[
            'Breaking cycles',
            'Ending stigma',
            'Western Sydney',
            'Youth-led',
          ]}
        />
      </div>

      {/* ═══════════════════════════════════════════════════════════════
          02 · THE HEART — REAL VOICE, ZERO BUBBLES
      ═══════════════════════════════════════════════════════════════ */}
      <section
        id="heart"
        className="relative px-6 sm:px-10 md:px-14 xl:pr-20 py-24 sm:py-32 max-w-[1340px] mx-auto"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-12 items-start">
          {/* Editorial copy & 3 hairline beats */}
          <div className="lg:col-span-7">
            <RevealFade>
              <p className="inline-flex items-center gap-2.5 text-[0.74rem] uppercase tracking-[0.18em] text-[#2e513e] font-medium">
                <span className="w-2 h-2 rounded-full bg-[#df362b]" aria-hidden="true" />
                Why we gather
              </p>
            </RevealFade>

            <blockquote className="mt-6 font-serif-display font-light text-[#133422] text-[clamp(2rem,4.3vw,3.45rem)] leading-[1.12] tracking-[-0.025em] max-w-[20ch]">
              <RevealLine delay={60}>“Nobody needs to be good at art.</RevealLine>
              <RevealLine delay={160}>
                What matters is a space where you can be{' '}
                <em className="italic">honest, have a laugh,</em>
              </RevealLine>
              <RevealLine delay={260}>and feel like you matter.”</RevealLine>
            </blockquote>

            <div className="mt-14 sm:mt-16 max-w-[56ch]">
              {THREE_BEATS.map((beat, idx) => (
                <RevealFade
                  key={beat.num}
                  delay={idx * 90}
                  className="py-6 border-t border-[#133422]/15 last:border-b grid grid-cols-[44px_1fr] gap-4 items-baseline"
                >
                  <span className="font-serif-display italic text-[0.95rem] text-[#df362b]">
                    {beat.num}
                  </span>
                  <div>
                    <h2 className="font-serif-display text-[1.4rem] sm:text-[1.55rem] font-normal tracking-[-0.015em] text-[#133422]">
                      {beat.title}
                    </h2>
                    <p className="mt-1.5 text-[0.96rem] leading-[1.65] text-[#133422]/78">
                      {beat.line}
                    </p>
                  </div>
                </RevealFade>
              ))}
            </div>
          </div>

          {/* Counter-parallax real artwork + real community photo */}
          <div className="lg:col-span-5 relative flex flex-col gap-12 sm:gap-14 lg:pt-10">
            <ParallaxFrame speed={-14} tilt={-1.4}>
              <figure>
                <div className="photo-canvas aspect-[4/3.6] w-full bg-[#fdfbf7]">
                  <img
                    src="/images/insight-integrational-trauma.png"
                    alt="Hand-drawn floral illustration: Recognising intergenerational trauma — Sometimes, the wounds we carry aren't just ours, they come from those who came before us."
                    loading="lazy"
                    className="w-full h-full object-contain p-3 sm:p-4"
                  />
                </div>
                <figcaption className="mt-3 font-hand text-[1.2rem] text-[#2e513e]">
                  From our community conversations
                </figcaption>
              </figure>
            </ParallaxFrame>

            <ParallaxFrame speed={20} tilt={1.2} className="w-[86%] self-end">
              <div className="photo-canvas aspect-[4/3.4] w-full">
                <img
                  src="/images/workshop-scrapbook.jpg"
                  alt="Young people holding up their handmade scrapbooks and collages at a Yes Help Network workshop"
                  loading="lazy"
                  className="w-full h-full object-cover object-[center_64%]"
                />
              </div>
            </ParallaxFrame>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          03 · REAL MOMENTS — SCROLL-DRIVEN HORIZONTAL PHOTO DRIFT
      ═══════════════════════════════════════════════════════════════ */}
      <section id="moments" className="relative py-16 sm:py-24">
        <div className="px-6 sm:px-10 md:px-14 xl:pr-20 max-w-[1340px] mx-auto flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <p className="inline-flex items-center gap-2.5 text-[0.74rem] uppercase tracking-[0.18em] text-[#2e513e] font-medium">
              <span className="w-2 h-2 rounded-full bg-[#df362b]" aria-hidden="true" />
              In the room
            </p>
            <h2 className="mt-3 font-serif-display font-light text-[clamp(2.2rem,5vw,4rem)] leading-[1.04] tracking-[-0.03em] text-[#133422]">
              <RevealLine>
                Rooms full of people <em className="italic">who get it.</em>
              </RevealLine>
            </h2>
          </div>
          <p className="text-[0.8rem] uppercase tracking-[0.16em] text-[#2e513e]/75">
            Scroll to drift →
          </p>
        </div>

        <HorizontalPhotoDrift photos={MOMENTS} />
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          04 · GATHERINGS — BUBBLE-FREE INTERACTIVE ARCHIVE
      ═══════════════════════════════════════════════════════════════ */}
      <section
        id="gatherings"
        className="relative px-6 sm:px-10 md:px-14 xl:pr-20 py-24 sm:py-32 max-w-[1340px] mx-auto"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
          <div>
            <p className="inline-flex items-center gap-2.5 text-[0.74rem] uppercase tracking-[0.18em] text-[#2e513e] font-medium">
              <span className="w-2 h-2 rounded-full bg-[#df362b]" aria-hidden="true" />
              Gatherings &amp; projects
            </p>
            <h2 className="mt-3 font-serif-display font-light text-[clamp(2.2rem,5vw,4.1rem)] leading-[1.04] tracking-[-0.03em] text-[#133422]">
              <RevealLine>Where we’ve been</RevealLine>
              <RevealLine delay={110}>
                <em className="italic">&amp; what we’re building.</em>
              </RevealLine>
            </h2>
          </div>

          <p className="text-[0.84rem] text-[#2e513e]/80 max-w-[30ch]">
            Select any gathering to read the story — or follow along live on Instagram.
          </p>
        </div>

        <GatheringsIndex />
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          05 · FOUNDER — YESHAL MANSOOR (UNBOXED PORTRAIT SPREAD)
      ═══════════════════════════════════════════════════════════════ */}
      <section
        id="yeshal"
        className="relative px-6 sm:px-10 md:px-14 xl:pr-20 py-20 sm:py-28 max-w-[1220px] mx-auto"
      >
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-14 items-center">
          <ParallaxFrame speed={36} tilt={-1.2} className="md:col-span-5">
            <div className="photo-canvas aspect-[4/4.6] w-full max-w-[430px]">
              <img
                src="/images/founder-portrait.png"
                alt="Yeshal Mansoor, founder of Yes Help Network"
                loading="lazy"
                className="w-full h-full object-cover object-[50%_18%]"
              />
            </div>
          </ParallaxFrame>

          <div className="md:col-span-7">
            <RevealFade>
              <p className="inline-flex items-center gap-2.5 text-[0.74rem] uppercase tracking-[0.18em] text-[#2e513e] font-medium">
                <span className="w-2 h-2 rounded-full bg-[#df362b]" aria-hidden="true" />
                Meet Yeshal
              </p>
            </RevealFade>

            <blockquote className="mt-6 font-serif-display font-light text-[#133422] text-[clamp(1.75rem,3.4vw,2.75rem)] leading-[1.2] tracking-[-0.02em]">
              <RevealLine delay={50}>“I know what it’s like to grow up</RevealLine>
              <RevealLine delay={140}>
                <em className="italic">carrying more than you can say out loud.</em>
              </RevealLine>
              <RevealLine delay={230}>
                That’s why I care so much about young people having a place where they feel
                like they matter.”
              </RevealLine>
            </blockquote>

            <RevealFade delay={320} className="mt-8 flex flex-wrap items-center justify-between gap-6 pt-6 border-t border-[#133422]/15">
              <div>
                <p className="font-serif-display text-[1.2rem] text-[#133422]">Yeshal Mansoor</p>
                <p className="text-[0.86rem] text-[#2e513e]/80">
                  Founder · Yes Help Network · Western Sydney
                </p>
              </div>

              <MagneticButton
                href={FOUNDER_LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer nofollow"
                variant="ghost"
                ariaLabel="Connect with Yeshal Mansoor on LinkedIn (opens in a new tab)"
              >
                <span>LinkedIn</span>
                <span aria-hidden="true">↗</span>
              </MagneticButton>
            </RevealFade>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          06 · SKY MEETS MEADOW — ORGANIC HORIZON & INVITATION
      ═══════════════════════════════════════════════════════════════ */}
      <div id="connect" className="relative mt-8">
        <MeadowHorizon />

        <footer className="bg-[#133422] text-[#fbf8f1] px-6 sm:px-10 md:px-14 xl:pr-20 pt-12 sm:pt-16 pb-12">
          <div className="max-w-[1340px] mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-10 lg:gap-16 items-end">
              <div>
                <p className="text-[0.74rem] uppercase tracking-[0.18em] text-[#fbf8f1]/60">
                  Growing together · Western Sydney
                </p>
                <h2 className="mt-4 font-serif-display font-light text-[clamp(2.5rem,6.5vw,5.4rem)] leading-[0.98] tracking-[-0.03em] text-[#fbf8f1] max-w-[14ch]">
                  <RevealLine>Every story deserves</RevealLine>
                  <RevealLine delay={120}>
                    <em className="italic text-[#f5c946]">to be seen.</em>
                  </RevealLine>
                </h2>
                <p className="mt-6 text-[1.02rem] leading-[1.65] text-[#fbf8f1]/75 max-w-[44ch]">
                  Run a workshop with us, partner as a school or council, or drop into our DMs
                  to say hello.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3.5 sm:gap-4">
                <MagneticButton
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  variant="light"
                  className="!bg-[#df362b] !border-[#df362b] !text-[#fbf8f1] hover:!text-[#133422]"
                  ariaLabel="Open @yeshelpnetwork on Instagram (opens in a new tab)"
                >
                  <span>@yeshelpnetwork</span>
                  <span aria-hidden="true">↗</span>
                </MagneticButton>

                <MagneticButton
                  href={STARTSOMEGOOD_URL}
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  variant="light"
                  ariaLabel="View Carrying Generations on StartSomeGood (opens in a new tab)"
                >
                  <span>Carrying Generations</span>
                  <span aria-hidden="true">↗</span>
                </MagneticButton>

                <MagneticButton
                  href={LINKEDIN_COMPANY_URL}
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  variant="light"
                  ariaLabel="Open Yes Help Network on LinkedIn (opens in a new tab)"
                >
                  <span>LinkedIn</span>
                  <span aria-hidden="true">↗</span>
                </MagneticButton>
              </div>
            </div>

            {/* Quiet botanical colophon */}
            <div className="mt-16 pt-7 border-t border-[#fbf8f1]/14 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[0.82rem] text-[#fbf8f1]/60">
              <div className="flex items-center gap-3">
                <LadybugMark className="w-7 h-7" ringColor="#f5c946" />
                <span>© {currentYear} Yes Help Network · Parramatta, NSW</span>
              </div>

              <p className="m-0">
                Built by{' '}
                <a
                  href="https://bashdemy.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#fbf8f1]/85 hover:text-[#f5c946] border-b border-[#fbf8f1]/30 pb-0.5 transition-colors"
                >
                  bashdemy
                </a>{' '}
                <span aria-hidden="true">🤍</span>
              </p>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
