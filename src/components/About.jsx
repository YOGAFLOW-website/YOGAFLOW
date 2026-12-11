import React, { useId, useState } from 'react';
import { SocialIcons } from './Icons';

const CHAKRAS = [
  {
    id: 'crown',
    label: 'Crown Chakra',
    side: 'right',
    cx: 266,
    cy: 42,
    lineEndX: 468,
    textX: 400,
    textY: 36,
    hasRing: true,
    ringRadius: 15,
  },
  {
    id: 'third-eye',
    label: 'Third Eye Chakra',
    side: 'right',
    cx: 266,
    cy: 80,
    lineEndX: 486,
    textX: 412,
    textY: 74,
    hasRing: true,
    ringRadius: 15,
  },
  {
    id: 'throat',
    label: 'Throat Chakra',
    side: 'right',
    cx: 266,
    cy: 132,
    lineEndX: 508,
    textX: 432,
    textY: 126,
    hasRing: true,
    ringRadius: 15,
  },
  {
    id: 'heart',
    label: 'Heart Chakra',
    side: 'right',
    cx: 266,
    cy: 194,
    lineEndX: 526,
    textX: 452,
    textY: 188,
    hasRing: true,
    ringRadius: 15,
  },
  {
    id: 'solar',
    label: 'Solar Plexus Chakra',
    side: 'left',
    cx: 226,
    cy: 294,
    lineEndX: 28,
    textX: 102,
    textY: 288,
    hasRing: false,
  },
  {
    id: 'sacral',
    label: 'Sacral Chakra',
    side: 'left',
    cx: 232,
    cy: 332,
    lineEndX: 34,
    textX: 98,
    textY: 326,
    hasRing: false,
  },
  {
    id: 'root',
    label: 'Root Chakra',
    side: 'left',
    cx: 240,
    cy: 368,
    lineEndX: 36,
    textX: 108,
    textY: 362,
    hasRing: false,
  },
];

// Additional lower golden rings along front leg matching the artwork
const LOWER_RINGS = [
  { cx: 267, cy: 382, r: 15 },
  { cx: 267, cy: 428, r: 14 },
  { cx: 267, cy: 474, r: 14 },
  { cx: 267, cy: 520, r: 13 },
];

const GOLD_SPARKLES = [
  { x: 185, y: 74, r: 1.6, o: 0.75 },
  { x: 162, y: 92, r: 2.3, o: 0.85 },
  { x: 205, y: 110, r: 1.4, o: 0.65 },
  { x: 142, y: 128, r: 1.8, o: 0.7 },
  { x: 174, y: 142, r: 1.3, o: 0.6 },
  { x: 158, y: 170, r: 1.5, o: 0.65 },
  { x: 126, y: 146, r: 1.2, o: 0.5 },
  { x: 318, y: 215, r: 1.7, o: 0.75 },
  { x: 306, y: 234, r: 2.1, o: 0.8 },
  { x: 328, y: 248, r: 1.5, o: 0.7 },
  { x: 312, y: 264, r: 1.3, o: 0.65 },
  { x: 336, y: 274, r: 1.8, o: 0.7 },
  { x: 324, y: 292, r: 1.4, o: 0.6 },
  { x: 342, y: 310, r: 1.5, o: 0.65 },
  { x: 374, y: 334, r: 1.7, o: 0.65 },
  { x: 324, y: 344, r: 1.3, o: 0.55 },
  { x: 304, y: 374, r: 1.6, o: 0.6 },
  { x: 256, y: 404, r: 1.4, o: 0.6 },
  { x: 248, y: 448, r: 1.5, o: 0.55 },
];

function ChakraRing({ cx, cy, r, active, glowId, goldId }) {
  return (
    <g
      className={`chakra-ring ${active ? 'is-active' : ''}`}
      style={{ transformOrigin: `${cx}px ${cy}px` }}
    >
      <circle cx={cx} cy={cy} r={r * 1.35} fill={`url(#${glowId})`} />
      <circle cx={cx} cy={cy} r={r} fill={`url(#${goldId})`} />
      <circle cx={cx} cy={cy} r={r * 0.48} fill="#1D1C18" />
    </g>
  );
}

export default function About({
  id = 'about',
  variantClass = '',
  bgColor = '#F4F5E4',
  topWaveFrom = null,
}) {
  const [activeChakra, setActiveChakra] = useState(null);
  const uid = useId().replace(/:/g, '');
  const glowId = `chakraGlow-${uid}`;
  const goldId = `chakraGold-${uid}`;
  const silhouetteGradId = `silhouetteGrad-${uid}`;
  const marbleTextureId = `marbleTexture-${uid}`;

  return (
    <section
      id={id}
      className={`about ${variantClass}`.trim()}
      style={{ '--about-bg': bgColor }}
    >
      {topWaveFrom && (
        <div className="about__top-wave" aria-hidden="true">
          <svg
            viewBox="0 0 1920 150"
            preserveAspectRatio="none"
            className="about__top-wave-svg"
          >
            <rect width="1920" height="150" fill={topWaveFrom} />
            <path
              d="M0,78 C240,126 480,32 780,68 C1080,104 1360,124 1640,72 C1765,49 1855,58 1920,76 L1920,150 L0,150 Z"
              fill={bgColor}
              opacity="0.45"
            />
            <path
              d="M0,96 C260,44 540,126 860,92 C1160,60 1440,34 1710,82 C1805,98 1875,104 1920,96 L1920,150 L0,150 Z"
              fill={bgColor}
            />
          </svg>
        </div>
      )}
      <div className="site-container about__grid">
        {/* Left Column: Chakra Silhouette + Vertical Social Icons */}
        <div className="about__visual">
          <div className="about__social-rail">
            <SocialIcons direction="vertical" variant="about" />
          </div>

          <svg
            viewBox="0 0 565 615"
            className="about__chakra-svg"
            role="img"
            aria-label="Standing yogi silhouette illustrating the seven chakras"
          >
            <defs>
              <radialGradient id={glowId} cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#F5CF6B" stopOpacity="0.65" />
                <stop offset="65%" stopColor="#D19C35" stopOpacity="0.22" />
                <stop offset="100%" stopColor="#D19C35" stopOpacity="0" />
              </radialGradient>
              <radialGradient id={goldId} cx="50%" cy="50%" r="50%">
                <stop offset="32%" stopColor="#262119" />
                <stop offset="52%" stopColor="#F3CD68" />
                <stop offset="78%" stopColor="#C98E29" />
                <stop offset="100%" stopColor="#6D4B16" stopOpacity="0.85" />
              </radialGradient>
              <linearGradient id={silhouetteGradId} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#1B1E1D" />
                <stop offset="50%" stopColor="#252826" />
                <stop offset="100%" stopColor="#171A19" />
              </linearGradient>
              <filter id={marbleTextureId} x="-5%" y="-5%" width="110%" height="110%">
                <feTurbulence
                  type="fractalNoise"
                  baseFrequency="0.035"
                  numOctaves="3"
                  seed="14"
                  result="noise"
                />
                <feColorMatrix
                  type="matrix"
                  values="0 0 0 0 0.35  0 0 0 0 0.35  0 0 0 0 0.33  0 0 0 0.14 0"
                  in="noise"
                  result="tintedNoise"
                />
                <feComposite in="tintedNoise" in2="SourceGraphic" operator="atop" />
              </filter>
            </defs>

            {/* Subtle scattered gold sparkles */}
            {GOLD_SPARKLES.map((dot, idx) => (
              <circle
                key={idx}
                cx={dot.x}
                cy={dot.y}
                r={dot.r}
                fill="#B88E3B"
                opacity={dot.o}
              />
            ))}

            {/* Standing Yogi Woman Side-Profile Silhouette (Anjali Mudra) */}
            <g filter={`url(#${marbleTextureId})`}>
              <path
                d="
                  M266,42
                  C279,42 290,48 296,57
                  C303,46 318,45 324,57
                  C330,68 327,86 315,93
                  C310,96 303,95 299,92
                  C297,104 290,115 284,122
                  C284,132 287,140 293,150
                  C303,166 306,188 302,216
                  C299,240 290,262 286,282
                  C284,294 287,306 293,318
                  C302,334 307,352 303,372
                  C299,392 289,412 285,436
                  C281,460 282,486 280,512
                  C279,534 277,556 276,574
                  C276,581 278,586 278,590
                  C278,596 270,599 258,599
                  C243,599 224,598 214,596
                  C208,594 207,588 213,585
                  C223,581 236,576 244,568
                  C248,563 250,552 250,536
                  C249,506 244,474 242,444
                  C240,418 237,390 237,362
                  C236,342 232,324 229,308
                  C226,294 227,282 225,274
                  C214,273 206,268 202,258
                  C196,244 193,228 190,214
                  C187,204 181,196 179,187
                  C178,180 183,174 186,166
                  C188,160 189,154 191,152
                  C193,150 196,154 198,162
                  C201,172 204,180 205,187
                  C208,195 207,204 209,215
                  C211,226 214,237 219,243
                  C223,234 225,221 225,208
                  C223,200 218,192 217,183
                  C217,172 224,158 233,146
                  C241,135 248,125 248,116
                  C248,112 243,110 239,109
                  C236,108 237,104 239,102
                  C237,100 237,97 239,95
                  C236,93 231,91 232,87
                  C233,83 238,77 240,70
                  C241,56 250,42 266,42 Z
                "
                fill={`url(#${silhouetteGradId})`}
              />
            </g>

            {/* Subtle inner arm highlight line matching panel background */}
            <path
              d="M196,184 C199,208 204,234 214,251 C222,262 238,262 252,250 C264,238 269,218 271,203"
              fill="none"
              stroke={bgColor}
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <path
              d="M210,256 C220,264 233,265 244,258"
              fill="none"
              stroke="#1E2120"
              strokeWidth="2"
              strokeLinecap="round"
            />

            {/* Golden Chakra Rings (Head -> Heart + Lower Leg Rings) */}
            {CHAKRAS.filter((c) => c.hasRing).map((c) => (
              <ChakraRing
                key={c.id}
                cx={c.cx}
                cy={c.cy}
                r={c.ringRadius}
                active={activeChakra === c.id}
                glowId={glowId}
                goldId={goldId}
              />
            ))}
            {LOWER_RINGS.map((ring, idx) => (
              <ChakraRing
                key={`lower-${idx}`}
                cx={ring.cx}
                cy={ring.cy}
                r={ring.r}
                active={false}
                glowId={glowId}
                goldId={goldId}
              />
            ))}

            {/* 7 Chakra Leader Lines & Handwritten Labels */}
            {CHAKRAS.map((chakra) => {
              const isRight = chakra.side === 'right';
              const startX = isRight ? chakra.cx + 22 : chakra.cx;
              const isActive = activeChakra === chakra.id;
              return (
                <g
                  key={chakra.id}
                  className={`chakra-callout ${isActive ? 'is-active' : ''}`}
                  onMouseEnter={() => setActiveChakra(chakra.id)}
                  onMouseLeave={() => setActiveChakra(null)}
                >
                  <line
                    x1={startX}
                    y1={chakra.cy}
                    x2={chakra.lineEndX}
                    y2={chakra.cy}
                    stroke="#3C4039"
                    strokeWidth={isActive ? '1.6' : '1.1'}
                  />
                  <text
                    x={chakra.textX}
                    y={chakra.textY}
                    textAnchor="middle"
                    className="chakra-label"
                  >
                    {chakra.label}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Right Column: ABOUT Heading & Exact Body Copy */}
        <div className="about__content">
          <h2 className="about__heading">ABOUT</h2>
          <p className="about__text">
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry. Lorem Ipsum has been the industry&apos;s standard dummy text
            ever since the 1500s, when an unknown printer took a galley of type
            and scrambled it to make a type specimen book.
          </p>
          <p className="about__text">
            It has survived not only five centuries, but also the leap into
            electronic typesetting, remaining essentially unchanged. It was
            popularised in the 1960s with the release of Letraset sheets
            containing Lorem Ipsum passages, and more recently with desktop
            publishing software like Aldus PageMaker including versions of Lorem
            Ipsum.
          </p>
        </div>
      </div>
    </section>
  );
}
