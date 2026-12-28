export function SantaClaus({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 140"
      className={`santa-claus ${className}`}
      aria-hidden="true"
      focusable="false"
    >
      <g className="santa-float">
        {/* Abrigo */}
        <path
          d="M34 88c5-12 15-18 26-18s21 6 26 18l8 38H26l8-38Z"
          fill="#7d343b"
        />
        <path d="M31 108h58v10H31z" fill="#c9a96e" />
        <rect x="53" y="107" width="14" height="12" rx="2" fill="#f4eee2" />
        <circle cx="60" cy="94" r="2.5" fill="#e6d6b4" />
        <circle cx="60" cy="101" r="2.5" fill="#e6d6b4" />

        {/* Brazo que saluda */}
        <g className="santa-wave">
          <path
            d="M84 91c12-7 17-17 15-29"
            fill="none"
            stroke="#7d343b"
            strokeWidth="12"
            strokeLinecap="round"
          />
          <path
            d="M94 66c2-5 5-8 8-9"
            fill="none"
            stroke="#f4eee2"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <circle cx="99" cy="57" r="6" fill="#e6b98e" />
        </g>

        {/* Rostro y barba */}
        <circle cx="60" cy="49" r="24" fill="#e6b98e" />
        <path
          d="M38 49c2 23 12 33 22 33s20-10 22-33c-8 8-14 11-22 11s-14-3-22-11Z"
          fill="#f4eee2"
        />
        <path d="M45 61c4 12 9 17 15 17s11-5 15-17" fill="#e6d6b4" opacity="0.45" />
        <circle cx="51" cy="46" r="2.2" fill="#12100e" />
        <circle cx="69" cy="46" r="2.2" fill="#12100e" />
        <circle cx="60" cy="54" r="4" fill="#d99a78" />
        <path d="M54 61c4 2 8 2 12 0" fill="none" stroke="#a86f5e" strokeWidth="1.5" strokeLinecap="round" />

        {/* Gorro */}
        <path
          d="M36 31c8-15 23-21 38-14 9 4 14 12 16 22-15-5-29-5-54-8Z"
          fill="#8f3f46"
        />
        <path
          d="M34 31c17 5 34 5 52 0l2 11c-18 6-36 6-56 0l2-11Z"
          fill="#f4eee2"
        />
        <circle cx="91" cy="18" r="7" fill="#e6d6b4" />
        <path d="M42 20c8-5 17-7 26-6" fill="none" stroke="#f4eee2" strokeWidth="3" strokeLinecap="round" opacity="0.5" />
      </g>
    </svg>
  );
}
