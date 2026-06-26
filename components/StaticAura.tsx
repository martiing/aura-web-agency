export default function StaticAura() {
  return (
    <div
      className="absolute inset-0 flex items-center justify-center"
      aria-hidden
    >
      <svg
        viewBox="0 0 400 400"
        className="h-[125%] w-[125%] max-w-none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <filter id="sa-glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="4" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <radialGradient id="sa-core" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#8b5cff" stopOpacity="0.35" />
            <stop offset="70%" stopColor="#8b5cff" stopOpacity="0" />
          </radialGradient>
        </defs>

        <circle cx="200" cy="200" r="160" fill="url(#sa-core)" />

        <g
          className="aura-spin"
          filter="url(#sa-glow)"
          fill="none"
          stroke="#a78bff"
          strokeWidth="1.4"
        >
          <ellipse cx="200" cy="200" rx="150" ry="58" opacity="0.85" />
          <ellipse
            cx="200"
            cy="200"
            rx="58"
            ry="150"
            opacity="0.6"
            stroke="#c4b1ff"
          />
          <circle cx="200" cy="200" r="120" opacity="0.22" />
        </g>

        <g
          className="aura-breathe"
          fill="none"
          stroke="#9a6dff"
          strokeWidth="1"
          opacity="0.3"
        >
          <polygon points="200,120 268,160 268,240 200,280 132,240 132,160" />
        </g>

        <g fill="#c4b1ff">
          <circle cx="120" cy="92" r="2" opacity="0.6" />
          <circle cx="300" cy="120" r="2.5" opacity="0.7" />
          <circle cx="320" cy="268" r="2" opacity="0.5" />
          <circle cx="92" cy="250" r="1.8" opacity="0.5" />
          <circle cx="200" cy="62" r="2.2" opacity="0.6" />
        </g>
      </svg>
    </div>
  );
}
