export function HeroGownSvg() {
  return (
    <svg
      className="hero-gown-wrap"
      viewBox="0 0 300 580"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="gG" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#e8b4a0" stopOpacity="0.88" />
          <stop offset="55%" stopColor="#c4786b" stopOpacity="0.65" />
          <stop offset="100%" stopColor="#6a2018" stopOpacity="0.35" />
        </linearGradient>
        <linearGradient id="gGold" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#c9a250" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#e8c97a" stopOpacity="0.7" />
        </linearGradient>
      </defs>

      <ellipse cx="150" cy="68" rx="25" ry="28" fill="rgba(232,180,160,0.68)" />
      <ellipse cx="150" cy="51" rx="20" ry="13" fill="rgba(12,6,3,0.88)" />
      <circle cx="150" cy="42" r="9" fill="rgba(12,6,3,0.82)" />
      <circle cx="138" cy="48" r="5" fill="rgba(12,6,3,0.7)" />
      <circle cx="162" cy="48" r="5" fill="rgba(12,6,3,0.7)" />
      <ellipse cx="126" cy="82" rx="2.5" ry="5" fill="rgba(201,162,80,0.8)" />
      <ellipse cx="174" cy="82" rx="2.5" ry="5" fill="rgba(201,162,80,0.8)" />

      <path d="M140,94 L143,115 Q150,119 157,115 L160,94 Q150,98 140,94Z" fill="rgba(232,180,160,0.62)" />

      <ellipse cx="70" cy="122" rx="42" ry="25" fill="rgba(232,180,160,0.62)" transform="rotate(-20 70 122)" />
      <ellipse cx="58" cy="130" rx="36" ry="20" fill="rgba(232,180,160,0.45)" transform="rotate(-12 58 130)" />
      <ellipse cx="80" cy="112" rx="30" ry="17" fill="rgba(232,180,160,0.35)" transform="rotate(-28 80 112)" />
      <ellipse cx="50" cy="118" rx="26" ry="14" fill="rgba(232,180,160,0.28)" transform="rotate(-8 50 118)" />

      <ellipse cx="230" cy="122" rx="42" ry="25" fill="rgba(232,180,160,0.62)" transform="rotate(20 230 122)" />
      <ellipse cx="242" cy="130" rx="36" ry="20" fill="rgba(232,180,160,0.45)" transform="rotate(12 242 130)" />
      <ellipse cx="220" cy="112" rx="30" ry="17" fill="rgba(232,180,160,0.35)" transform="rotate(28 220 112)" />
      <ellipse cx="250" cy="118" rx="26" ry="14" fill="rgba(232,180,160,0.28)" transform="rotate(8 250 118)" />

      <path d="M98,115 Q150,103 202,115 L212,196 Q150,212 88,196 Z" fill="url(#gG)" opacity="0.88" />
      <path d="M102,122 Q125,113 150,124 Q175,113 198,122" fill="none" stroke="rgba(201,162,80,0.55)" strokeWidth="1.4" />

      <path d="M90,194 Q150,212 210,194 L217,242 Q150,260 83,242 Z" fill="url(#gG)" opacity="0.8" />
      <path d="M85,240 C64,268 35,338 24,448 L276,448 C265,338 236,268 215,240 Q150,260 85,240 Z" fill="url(#gG)" opacity="0.62" />
      <path d="M36,440 C30,465 42,488 72,494 L228,494 C258,488 270,465 264,440 Z" fill="url(#gG)" opacity="0.4" />

      <g fill="url(#gGold)">
        <circle cx="135" cy="132" r="1.6" /><circle cx="150" cy="127" r="1.9" /><circle cx="165" cy="132" r="1.6" />
        <circle cx="128" cy="148" r="1.3" /><circle cx="143" cy="144" r="1.5" /><circle cx="158" cy="147" r="1.5" />
        <circle cx="172" cy="151" r="1.3" />
        <circle cx="122" cy="165" r="1.1" /><circle cx="138" cy="162" r="1.4" /><circle cx="152" cy="164" r="1.4" />
        <circle cx="167" cy="162" r="1.3" /><circle cx="180" cy="167" r="1.1" />
        <circle cx="130" cy="180" r="1.2" /><circle cx="148" cy="177" r="1.3" /><circle cx="165" cy="178" r="1.2" />
        <line x1="136" y1="108" x2="133" y2="196" stroke="rgba(201,162,80,0.38)" strokeWidth="0.7" fill="none" />
        <line x1="150" y1="104" x2="150" y2="198" stroke="rgba(201,162,80,0.42)" strokeWidth="0.7" fill="none" />
        <line x1="164" y1="108" x2="167" y2="196" stroke="rgba(201,162,80,0.38)" strokeWidth="0.7" fill="none" />
      </g>

      <g fill="rgba(201,162,80,0.5)">
        <circle cx="118" cy="220" r="1.2" /><circle cx="138" cy="218" r="1.4" />
        <circle cx="158" cy="220" r="1.4" /><circle cx="178" cy="217" r="1.2" />
      </g>

      <g fill="rgba(201,162,80,0.38)">
        <circle cx="108" cy="280" r="1.3" /><circle cx="188" cy="270" r="1.1" />
        <circle cx="88" cy="340" r="1.2" /><circle cx="208" cy="325" r="1.0" />
        <circle cx="128" cy="375" r="1.4" /><circle cx="172" cy="395" r="1.1" />
        <circle cx="72" cy="415" r="1.0" /><circle cx="225" cy="405" r="1.2" />
        <circle cx="148" cy="435" r="0.9" />
      </g>
    </svg>
  )
}
