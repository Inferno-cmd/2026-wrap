import HeroBackdrop from './motion/HeroBackdrop.jsx';

export default function Hero({ onPlay }) {
  return (
    <header className="hero" id="top">
      <HeroBackdrop />
      <div className="wrap">
        <p className="eyebrow rise">An untold story in seven chapters</p>
        <h1 className="title rise" style={{ '--d': '.1s' }}>
          2026: the year <em>nobody saw.</em>
        </h1>
        <p className="tag rise" style={{ '--d': '.25s' }}>
          You thought you knew my 2026?
        </p>
        <p className="tag rise" style={{ '--d': '.35s', fontSize: '1.15rem', opacity: 0.85, marginTop: '.6rem' }}>
          A lot happened behind the scenes. This is the part that didn’t make it onto the timeline.
        </p>
        <div className="cta-row rise" style={{ '--d': '.5s' }}>
          <a className="cta" href="#invite">
            Step inside ↓
          </a>
          <button className="cta ghost" type="button" onClick={onPlay}>
            Watch the short version ▶
          </button>
        </div>
      </div>
      <svg className="land" viewBox="0 170 1200 250" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
        <defs>
          <radialGradient id="glow" cx="51%" cy="64%" r="55%">
            <stop offset="0" stopColor="#ffd9a0" stopOpacity=".75" />
            <stop offset=".45" stopColor="#ffb3cf" stopOpacity=".3" />
            <stop offset="1" stopColor="#ffb3cf" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="fadeTop" gradientUnits="userSpaceOnUse" x1="0" y1="170" x2="0" y2="262">
            <stop offset="0" stopColor="#000" />
            <stop offset="1" stopColor="#fff" />
          </linearGradient>
          <mask id="glowMask" maskUnits="userSpaceOnUse" x="0" y="0" width="1200" height="420">
            <rect width="1200" height="420" fill="url(#fadeTop)" />
          </mask>
        </defs>
        <rect width="1200" height="420" fill="url(#glow)" mask="url(#glowMask)" />
        <path d="M0 420V300L140 232L262 292L402 190L542 282L642 240L762 302L902 200L1042 272L1200 222V420Z" fill="#9a5598" />
        <path d="M0 420V352L180 302L332 346L520 292L702 342L882 302L1052 346L1200 312V420Z" fill="#6f3a82" />
        <path d="M0 420V384Q300 336 600 378T1200 356V420Z" fill="#fff1f5" />
        <path d="M600 420C540 384 700 364 652 326S590 292 616 264" fill="none" stroke="#e0568a" strokeWidth="4" strokeLinecap="round" strokeDasharray="3 12" className="walk" />
        <circle cx="616" cy="262" r="6" fill="#ffd9a0" className="sun" />
      </svg>
    </header>
  );
}
