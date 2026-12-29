/** The road through six districts, one landmark per unit. Decorative. */
export function TownScene({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 1440 420" preserveAspectRatio="xMidYMax slice" className={className} aria-hidden="true">
      <path d="M0 210c180-70 330-60 520-10s330 20 520-30 280-30 400 10v240H0Z" fill="#CDEFD0" />
      <path d="M0 262c220-60 420-30 640-6s480-50 800-14v178H0Z" fill="#9FE08A" />

      {/* 1. Corner shop */}
      <g transform="translate(90 150)">
        <rect y="34" width="130" height="96" rx="6" fill="#fff" />
        <rect x="16" y="66" width="42" height="36" rx="4" fill="#BDEBFF" />
        <rect x="76" y="66" width="36" height="64" rx="4" fill="#203B56" />
        <path d="M-8 26h146l-10 30H2Z" fill="#43C900" />
        <path d="M21 26h29l-2 30H22ZM79 26h29l-5 30H79Z" fill="#fff" />
      </g>
      {/* 2. Bank */}
      <g transform="translate(330 118)">
        <path d="M0 48 80 4l80 44Z" fill="#2CC9B6" />
        <circle cx="80" cy="32" r="9" fill="#fff" />
        <rect x="6" y="48" width="148" height="12" fill="#fff" />
        <path d="M18 60h16v66H18ZM54 60h16v66H54ZM90 60h16v66H90ZM126 60h16v66h-16Z" fill="#fff" />
        <path d="M34 60h20v66H34ZM70 60h20v66H70ZM106 60h20v66h-20Z" fill="#158F81" />
        <rect y="126" width="160" height="14" rx="3" fill="#fff" />
      </g>
      {/* 3. Mall with a card for a sign */}
      <g transform="translate(580 134)">
        <rect y="50" width="150" height="88" rx="6" fill="#FF8F6B" />
        <path d="M14 78h34v60H14ZM58 78h34v60H58ZM102 78h34v60h-34Z" fill="#FFE3D8" />
        <g transform="rotate(-6 75 24)">
          <rect x="36" y="2" width="78" height="48" rx="7" fill="#203B56" />
          <rect x="36" y="13" width="78" height="9" fill="#FFC233" />
          <rect x="44" y="32" width="26" height="6" rx="3" fill="#fff" />
        </g>
      </g>
      {/* 4. Towers that climb like a chart */}
      <g transform="translate(822 84)">
        <rect y="110" width="38" height="74" rx="4" fill="#6DB3FF" />
        <rect x="44" y="76" width="38" height="108" rx="4" fill="#3F8FE8" />
        <rect x="88" y="92" width="38" height="92" rx="4" fill="#6DB3FF" />
        <rect x="132" y="30" width="38" height="154" rx="4" fill="#3F8FE8" />
        <path
          d="M12 126h14M12 144h14M56 92h14M56 110h14M56 128h14M100 108h14M100 126h14M144 48h14M144 66h14M144 84h14M144 102h14"
          stroke="#fff"
          strokeWidth="7"
        />
      </g>
      {/* 5. Office shaped like a pay stub */}
      <g transform="translate(1062 108)">
        <path d="M0 14 11 4l11 10L33 4l11 10L55 4l11 10L77 4l11 10L99 4l11 10v146H0Z" fill="#fff" />
        <path d="M16 38h48M16 58h34M16 78h42" stroke="#C6D3CB" strokeWidth="8" strokeLinecap="round" />
        <path d="M82 38h12M82 58h12M82 78h12" stroke="#FFC233" strokeWidth="8" strokeLinecap="round" />
        <rect x="38" y="108" width="34" height="52" rx="4" fill="#203B56" />
      </g>
      {/* 6. Home on the hill */}
      <g transform="translate(1258 96)">
        <path d="M112 4h18v46h-18Z" fill="#8A5530" />
        <path d="M-8 62 70 0l78 62Z" fill="#B49BFF" />
        <rect x="10" y="62" width="120" height="84" fill="#fff" />
        <rect x="26" y="80" width="32" height="28" rx="4" fill="#FFE08A" />
        <rect x="80" y="86" width="32" height="60" rx="4" fill="#203B56" />
      </g>

      {/* Trees */}
      {[
        [44, 236],
        [272, 226],
        [540, 238],
        [772, 236],
        [1026, 230],
        [1206, 226],
        [1418, 232],
      ].map(([x, y]) => (
        <g key={x} transform={`translate(${x} ${y})`}>
          <rect x="-4" y="16" width="8" height="28" fill="#8A5530" />
          <ellipse cy="4" rx="22" ry="27" fill="#2F8F00" />
          <ellipse cx="-5" cy="-3" rx="12" ry="15" fill="#43A81A" />
        </g>
      ))}

      <path d="M-20 340c260-70 420 40 700 6s500-60 780 0" fill="none" stroke="#203B56" strokeWidth="66" />
      <path
        d="M-20 340c260-70 420 40 700 6s500-60 780 0"
        fill="none"
        stroke="#fff"
        strokeWidth="4"
        strokeDasharray="22 22"
      />
    </svg>
  );
}
