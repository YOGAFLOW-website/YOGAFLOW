import React from 'react';

function MeditatingWomanIllustration() {
  return (
    <svg
      viewBox="0 0 220 185"
      className="course-card__woman-svg"
      role="img"
      aria-label="Illustration of a meditating woman"
    >
      {/* Tilted soft sage-gray oval backdrop */}
      <ellipse
        cx="110"
        cy="94"
        rx="94"
        ry="76"
        transform="rotate(-14 110 94)"
        fill="#B9C8BE"
      />

      {/* Ponytail flowing to the left */}
      <path
        d="M84,48 C68,38 56,50 61,67 C65,81 55,90 48,86 C55,99 75,98 84,82 C90,71 91,56 84,48 Z"
        fill="#1F4D55"
      />

      {/* Coral-orange 6-petal flower in hair */}
      <g transform="translate(80, 50)">
        <circle cx="0" cy="-6.5" r="3.8" fill="#EE7A45" />
        <circle cx="5.8" cy="-3.2" r="3.8" fill="#EE7A45" />
        <circle cx="5.8" cy="3.2" r="3.8" fill="#EE7A45" />
        <circle cx="0" cy="6.5" r="3.8" fill="#EE7A45" />
        <circle cx="-5.8" cy="3.2" r="3.8" fill="#EE7A45" />
        <circle cx="-5.8" cy="-3.2" r="3.8" fill="#EE7A45" />
        <circle cx="0" cy="0" r="2.6" fill="#F9CE73" />
      </g>

      {/* Head hair */}
      <circle cx="111" cy="52" r="23" fill="#1F4D55" />

      {/* Ears */}
      <circle cx="92" cy="59" r="4" fill="#F29E6E" />
      <circle cx="130" cy="59" r="4" fill="#F29E6E" />

      {/* Face */}
      <path
        d="M93,54 C93,42 101,35 111,35 C121,35 129,42 129,54 C129,67 121,75 111,75 C101,75 93,67 93,54 Z"
        fill="#F6AE82"
      />
      {/* Hair swoop across forehead */}
      <path
        d="M92,53 C94,38 103,32 114,32 C124,32 131,41 130,53 C126,44 121,40 116,39 C112,46 101,51 92,53 Z"
        fill="#1F4D55"
      />

      {/* Closed peaceful eyes & gentle smile */}
      <path
        d="M100,56 Q103.5,58.5 107,56"
        fill="none"
        stroke="#8C533B"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M115,56 Q118.5,58.5 122,56"
        fill="none"
        stroke="#8C533B"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M107,65 Q111,68 115,65"
        fill="none"
        stroke="#B86B4B"
        strokeWidth="1.4"
        strokeLinecap="round"
      />

      {/* Neck */}
      <rect x="105" y="72" width="12" height="12" rx="5" fill="#F29E6E" />

      {/* Left & Right Arms extending to Chin Mudra */}
      <path
        d="M84,96 L65,127 C62,132 54,132 48,131 L34,129 C30,129 29,134 34,135 L58,139 C66,140 72,136 77,128 L91,106 Z"
        fill="#F6AE82"
      />
      <path
        d="M138,96 L157,127 C160,132 168,132 174,131 L188,129 C192,129 193,134 188,135 L164,139 C156,140 150,136 145,128 L131,106 Z"
        fill="#F6AE82"
      />

      {/* Slate-purple short sleeve t-shirt */}
      <path
        d="M90,82 C98,80 124,80 132,82 L149,95 L139,109 L131,102 L129,128 L93,128 L91,102 L83,109 L73,95 Z"
        fill="#7E729A"
      />
      {/* Subtle shirt collar */}
      <path
        d="M103,81 Q111,87 119,81"
        fill="none"
        stroke="#6B5F86"
        strokeWidth="2"
      />

      {/* Teal shorts / hip base */}
      <path
        d="M93,127 L129,127 L138,144 C122,149 100,149 84,144 Z"
        fill="#4A838A"
      />

      {/* Cross-legged coral-orange legs */}
      <path
        d="M86,136 C67,138 60,148 64,158 C68,166 86,166 112,163 C136,160 152,155 154,146 C155,140 146,136 134,136 L112,147 Z"
        fill="#EE7A45"
      />
      <path
        d="M134,136 C151,138 159,147 156,157 C152,165 135,166 108,163 C84,160 68,155 66,147 C65,141 74,137 86,137 L109,148 Z"
        fill="#E46C38"
      />
      {/* Crossed feet peeks */}
      <ellipse cx="86" cy="158" rx="9" ry="5" fill="#F6AE82" />
      <ellipse cx="136" cy="158" rx="9" ry="5" fill="#F6AE82" />
    </svg>
  );
}

export default function Courses({
  scrollY,
  onLearnMore,
  onInterested,
  onNotifyMe,
}) {
  const mountainShift = Math.min(Math.max((scrollY - 900) * 0.05, -20), 35);
  const cliffShift = Math.min(Math.max((scrollY - 900) * 0.08, -25), 50);

  return (
    <section id="courses" className="courses">
      {/* Full-bleed Illustrated Mountain & Cliff Landscape */}
      <div className="courses__landscape" aria-hidden="true">
        <svg
          viewBox="0 0 1920 1900"
          preserveAspectRatio="xMidYMin slice"
          className="courses__landscape-svg"
        >
          <defs>
            <linearGradient id="skyWarm" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#D9E4DC" />
              <stop offset="15%" stopColor="#EBE2C8" />
              <stop offset="32%" stopColor="#DFCEAE" />
              <stop offset="56%" stopColor="#5D4D5E" />
              <stop offset="82%" stopColor="#132B2B" />
              <stop offset="100%" stopColor="#132B2B" />
            </linearGradient>
            <linearGradient id="cliffGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#264745" />
              <stop offset="45%" stopColor="#193434" />
              <stop offset="100%" stopColor="#132B2B" />
            </linearGradient>
            <linearGradient id="forestFade" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#1E3838" stopOpacity="0.95" />
              <stop offset="45%" stopColor="#152E2E" />
              <stop offset="78%" stopColor="#132B2B" />
              <stop offset="100%" stopColor="#132B2B" />
            </linearGradient>
          </defs>

          {/* Base sky-to-forest background */}
          <rect width="1920" height="1900" fill="url(#skyWarm)" />

          {/* Rolling sand-cream transition hills from lower About section */}
          <path
            d="M0,0 L1920,0 L1920,165 C1730,108 1520,106 1320,162 C1120,218 910,158 700,112 C460,60 210,124 0,182 Z"
            fill="#D9E4DC"
          />
          <path
            d="M0,178 C230,85 480,68 720,130 C950,188 1130,78 1360,108 C1580,136 1760,176 1920,142 L1920,320 L0,320 Z"
            fill="#EDE5CE"
            opacity="0.72"
          />
          <path
            d="M0,275 C280,135 590,140 860,222 C1130,302 1400,112 1690,142 C1800,152 1870,182 1920,208 L1920,490 L0,490 Z"
            fill="#E3D4B6"
          />

          {/* Warm sunlit sky mist behind cliffs & headings */}
          <path
            d="M0,305 C320,235 660,280 1020,265 C1380,250 1650,230 1920,262 L1920,860 L0,860 Z"
            fill="#E4D4B5"
            opacity="0.78"
          />

          {/* Soft Cream Clouds */}
          <g fill="#F0E7D0" opacity="0.74">
            <path d="M-40,615 Q80,435 240,515 Q360,455 460,540 Q580,505 690,590 L690,760 L-40,760 Z" />
            <path d="M510,625 Q650,505 790,575 Q920,540 1050,620 L1050,780 L510,780 Z" opacity="0.65" />
            <path d="M1260,595 Q1430,490 1610,565 Q1760,510 1940,585 L1940,800 L1260,800 Z" opacity="0.58" />
          </g>

          {/* Midground Purple-Mauve Mountains (subtle parallax) */}
          <g style={{ transform: `translate3d(0, ${mountainShift}px, 0)` }}>
            {/* Left purple peak behind cliff */}
            <polygon
              points="-40,850 250,560 420,650 510,630 730,850"
              fill="#947896"
            />
            <polygon
              points="250,560 330,725 510,630 730,850 220,850"
              fill="#7E6280"
              opacity="0.72"
            />

            {/* Right purple mountain behind cards */}
            <polygon
              points="1350,910 1660,695 1785,715 1940,610 1940,1040 1200,1040"
              fill="#977B98"
            />
            <polygon
              points="1660,695 1730,840 1940,730 1940,1040 1440,1040"
              fill="#7A5F7C"
              opacity="0.78"
            />

            {/* Distant misty valley mountain ridge */}
            <path
              d="M520,845 L760,715 L940,780 L1180,700 L1460,835 L1920,765 L1920,1180 L520,1180 Z"
              fill="#6C5A70"
              opacity="0.88"
            />
            {/* Sunlit mist glint between cards */}
            <ellipse cx="1095" cy="878" rx="150" ry="18" fill="#F0E8CE" opacity="0.75" />
          </g>

          {/* Two small flying birds on upper right */}
          <g fill="none" stroke="#856F80" strokeWidth="2.4" strokeLinecap="round">
            <path d="M1618,465 Q1628,455 1635,467 Q1643,456 1653,465" />
            <path d="M1745,432 Q1753,424 1759,434 Q1766,425 1774,432" />
          </g>

          {/* Lower Evergreen Pine Forest Silhouettes */}
          <g fill="#264040" opacity="0.92">
            <path d="M620,1020 L640,940 L660,1020 Z" />
            <path d="M675,1035 L702,915 L728,1035 Z" />
            <path d="M745,1025 L765,950 L785,1025 Z" />
            <path d="M845,1040 L875,920 L905,1040 Z" />
            <path d="M1110,1045 L1140,905 L1170,1045 Z" />
            <path d="M1185,1050 L1210,945 L1235,1050 Z" />
            <path d="M1265,1065 L1300,910 L1335,1065 Z" />
            <path d="M1590,1060 L1630,895 L1670,1060 Z" />
            <path d="M1695,1070 L1735,875 L1775,1070 Z" />
            <path d="M1795,1065 L1845,840 L1895,1065 Z" />
          </g>

          {/* Foreground Left Rocky Cliff + Lunging Yogi Silhouette */}
          <g style={{ transform: `translate3d(0, ${cliffShift}px, 0)` }}>
            {/* Cliff rock mass */}
            <path
              d="M-20,730 L120,765 L320,710 L585,606 L665,584 L710,606 L755,678 L715,748 L738,815 L690,910 L635,1015 L590,1150 L-20,1150 Z"
              fill="url(#cliffGrad)"
            />
            {/* Faceted rock shadow & highlight ledges */}
            <polygon
              points="160,780 585,606 665,584 615,665 360,765"
              fill="#2B4F4C"
              opacity="0.55"
            />
            <polygon
              points="420,770 665,584 710,606 745,682 675,798 530,830"
              fill="#142A2A"
              opacity="0.7"
            />
            {/* Dark pine silhouette on far-left edge */}
            <path
              d="M0,615 L25,665 L10,675 L45,735 L18,745 L65,815 L25,825 L85,905 L0,920 Z"
              fill="#132B2B"
            />

            {/* Yogi Silhouette in Crescent High Lunge planted firmly on cliff ridge */}
            <g transform="translate(525, 438) scale(1.16)" fill="#183131">
              {/* Back leg planted cleanly along slope */}
              <path d="M62,139 L12,163 L4,166 L14,169 L68,145 Z" />
              {/* Front bent knee & foot planted firmly on cliff edge */}
              <path d="M70,136 L108,122 L119,144 L125,146 L120,151 L110,149 L99,132 L72,143 Z" />
              {/* Arched torso opening up and forward */}
              <path d="M62,139 C68,126 74,113 75,98 C75,89 72,82 66,76 L76,72 C85,81 88,94 83,109 C79,122 75,131 72,140 Z" />
              {/* Head tilted slightly up */}
              <circle cx="67" cy="69" r="8.2" />
              {/* Flowing wavy ponytail */}
              <path d="M60,67 C48,68 41,76 46,86 C40,80 37,67 47,61 C53,57 59,60 63,64 Z" />
              {/* Graceful arms swept up and slightly back */}
              <path d="M68,81 C54,68 41,54 27,40 C25,38 28,35 31,38 C46,50 60,63 73,75 Z" />
              <path d="M72,78 C59,63 47,47 35,31 C33,29 36,26 39,29 C53,43 65,58 77,73 Z" />
            </g>
          </g>

          {/* Deep Dark Forest Base seamlessly matching #132B2B Footer */}
          <path
            d="M0,990 C240,1000 480,1040 760,1060 C1060,1080 1380,1040 1680,1050 C1790,1054 1865,1065 1920,1076 L1920,1900 L0,1900 Z"
            fill="url(#forestFade)"
          />
          <rect y="1460" width="1920" height="440" fill="#132B2B" />
        </svg>
      </div>

      {/* Foreground Content */}
      <div className="courses__content site-container">
        {/* Top Row: Right-aligned COURSES + 2 Course Cards */}
        <div className="courses__top-area">
          <h2 className="courses__heading">COURSES</h2>

          <div className="courses__cards-grid">
            {/* Card 1: Abhyasa for Young Yogis */}
            <article className="course-card">
              <div className="course-card__inner">
                <div className="course-card__body-wrap">
                  <h3 className="course-card__title">
                    Abhyasa for
                    <br />
                    Young Yogis
                  </h3>
                  <p className="course-card__desc">
                    a unique yoga program for children between the age of 7 and 17
                  </p>
                </div>
                <button
                  type="button"
                  className="plum-pill-btn"
                  onClick={onLearnMore}
                >
                  Learn More
                </button>
              </div>
            </article>

            {/* Card 2: Abhyasa for Women */}
            <article className="course-card course-card--women">
              <div className="course-card__inner">
                <div className="course-card__illustration">
                  <MeditatingWomanIllustration />
                </div>
                <h3 className="course-card__title">
                  Abhyasa for
                  <br />
                  Women
                </h3>
                <p className="course-card__soon">- Coming Soon -</p>
              </div>
            </article>
          </div>
        </div>

        {/* Bottom Full-Width Dual-Column Card */}
        <div className="courses__wide-card">
          <div className="courses__wide-inner">
            <div className="courses__wide-col">
              <h3 className="courses__wide-title">Need Online Courses ?</h3>
              <p className="courses__wide-desc">
                We are initially targeting offline courses but if the interest
                is High, We shall meet you online soon!
              </p>
              <button
                type="button"
                className="plum-pill-btn"
                onClick={onInterested}
              >
                I’m Interested
              </button>
            </div>

            <div className="courses__wide-col">
              <h3 className="courses__wide-title">More Courses in the works</h3>
              <p className="courses__wide-desc">
                We are already designing more unique courses for Everyone.
              </p>
              <button
                type="button"
                className="plum-pill-btn"
                onClick={onNotifyMe}
              >
                Notify Me
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
