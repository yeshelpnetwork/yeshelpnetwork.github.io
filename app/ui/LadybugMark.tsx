export default function LadybugMark({
  className = 'w-11 h-11',
  ringColor = '#184A2C',
}: {
  className?: string;
  ringColor?: string;
}) {
  // 28 organic dots forming the signature dotted ring around the ladybug
  const dots = Array.from({ length: 28 }, (_, i) => {
    const angle = (i / 28) * Math.PI * 2 - Math.PI / 2;
    const cx = 50 + Math.cos(angle) * 43;
    const cy = 50 + Math.sin(angle) * 43;
    const deg = (angle * 180) / Math.PI + 90;
    return { cx, cy, deg, i };
  });

  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Signature dotted botanical ring */}
      {dots.map((d) => (
        <ellipse
          key={d.i}
          cx={d.cx.toFixed(1)}
          cy={d.cy.toFixed(1)}
          rx="2.35"
          ry="1.7"
          transform={`rotate(${d.deg.toFixed(1)} ${d.cx.toFixed(1)} ${d.cy.toFixed(1)})`}
          fill={ringColor}
        />
      ))}

      {/* Antennae */}
      <path
        d="M44 27C42.5 23 39.5 20.5 36.5 20"
        stroke="#1C1E21"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <path
        d="M56 27C57.5 23 60.5 20.5 63.5 20"
        stroke="#1C1E21"
        strokeWidth="3.2"
        strokeLinecap="round"
      />

      {/* Head */}
      <path
        d="M36 37C37 28.5 43 24.5 50 24.5C57 24.5 63 28.5 64 37H36Z"
        fill="#1C1E21"
      />

      {/* Crimson wing shells */}
      <path
        d="M36 37C29 41.5 26 51.5 27.5 62C29.3 74 39.5 82.5 50 82.5C60.5 82.5 70.7 74 72.5 62C74 51.5 71 41.5 64 37H36Z"
        fill="#E53229"
      />

      {/* Center wing split */}
      <path
        d="M48.6 37H51.4L53.4 82.2C52.3 82.4 51.1 82.5 50 82.5C48.9 82.5 47.7 82.4 46.6 82.2L48.6 37Z"
        fill="#1C1E21"
      />

      {/* Left spots */}
      <circle cx="42" cy="46.5" r="3.6" fill="#1C1E21" />
      <circle cx="33.5" cy="56" r="4.1" fill="#1C1E21" />
      <circle cx="41.5" cy="65.5" r="3.6" fill="#1C1E21" />
      <circle cx="36" cy="74" r="2.9" fill="#1C1E21" />

      {/* Right spots */}
      <circle cx="58" cy="46.5" r="3.6" fill="#1C1E21" />
      <circle cx="66.5" cy="56" r="4.1" fill="#1C1E21" />
      <circle cx="58.5" cy="65.5" r="3.6" fill="#1C1E21" />
      <circle cx="64" cy="74" r="2.9" fill="#1C1E21" />
    </svg>
  );
}
