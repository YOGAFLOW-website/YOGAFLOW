import React, { useState } from 'react';

function PostureIllustration({ pose }) {
  switch (pose) {
    case 'warrior2':
      return (
        <svg viewBox="0 0 220 170" className="flashcard-pose-svg" aria-hidden="true">
          <ellipse cx="110" cy="88" rx="88" ry="66" transform="rotate(-10 110 88)" fill="#D9E4DC" />
          <circle cx="110" cy="40" r="11" fill="#1F4D55" />
          <path d="M110 53 L110 96" stroke="#1F4D55" strokeWidth="14" strokeLinecap="round" />
          <path d="M52 66 L168 66" stroke="#EE7A45" strokeWidth="9" strokeLinecap="round" />
          <path d="M110 96 L74 142 L62 142" fill="none" stroke="#1F4D55" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M110 96 L146 112 L148 144" fill="none" stroke="#1F4D55" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="42" y1="146" x2="178" y2="146" stroke="#7b6982" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'cobra':
      return (
        <svg viewBox="0 0 220 170" className="flashcard-pose-svg" aria-hidden="true">
          <ellipse cx="110" cy="88" rx="88" ry="66" transform="rotate(8 110 88)" fill="#D9E4DC" />
          <circle cx="152" cy="56" r="11" fill="#1F4D55" />
          <path d="M46 138 Q98 136 124 106 Q142 82 148 68" fill="none" stroke="#1F4D55" strokeWidth="14" strokeLinecap="round" />
          <path d="M138 86 L142 138" stroke="#EE7A45" strokeWidth="9" strokeLinecap="round" />
          <line x1="36" y1="142" x2="184" y2="142" stroke="#7b6982" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'tree':
      return (
        <svg viewBox="0 0 220 170" className="flashcard-pose-svg" aria-hidden="true">
          <ellipse cx="110" cy="88" rx="88" ry="66" transform="rotate(-6 110 88)" fill="#D9E4DC" />
          <circle cx="110" cy="34" r="11" fill="#1F4D55" />
          <path d="M110 48 L110 98" stroke="#1F4D55" strokeWidth="14" strokeLinecap="round" />
          <path d="M110 98 L110 144" stroke="#1F4D55" strokeWidth="10" strokeLinecap="round" />
          <path d="M110 98 L138 110 L114 120" fill="none" stroke="#1F4D55" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M102 64 L88 42 L110 20 M118 64 L132 42 L110 20" fill="none" stroke="#EE7A45" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="56" y1="146" x2="164" y2="146" stroke="#7b6982" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 220 170" className="flashcard-pose-svg" aria-hidden="true">
          <ellipse cx="110" cy="88" rx="88" ry="66" transform="rotate(10 110 88)" fill="#D9E4DC" />
          <circle cx="110" cy="44" r="11" fill="#1F4D55" />
          <path d="M110 58 L110 106" stroke="#1F4D55" strokeWidth="15" strokeLinecap="round" />
          <path d="M68 128 Q110 114 152 128 Q110 144 68 128 Z" fill="#EE7A45" />
          <path d="M98 70 Q76 86 78 112" fill="none" stroke="#1F4D55" strokeWidth="8" strokeLinecap="round" />
          <path d="M122 70 Q144 86 142 112" fill="none" stroke="#1F4D55" strokeWidth="8" strokeLinecap="round" />
          <line x1="48" y1="144" x2="172" y2="144" stroke="#7b6982" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
  }
}

const FLASHCARDS = [
  {
    id: 'rishikesh-roots',
    pose: 'warrior2',
    poseName: 'Warrior II',
    title: 'Authentic Rishikesh Yoga',
    description:
      'Born in Rishikesh in August 2025, YogaFlow brings authentic Indian yoga straight into your home—aimed first at relieving back and neck pain caused by 7–8 hour desk days.',
    highlight: 'Authentic teachers, zero travel',
  },
  {
    id: 'ai-correction',
    pose: 'cobra',
    poseName: 'Cobra Pose',
    title: 'Live AI Posture Correction',
    description:
      'Practise in front of your phone or laptop camera. Our AI tracks 33 joints in real time, measures key angles, and tells you what to adjust while you’re still in the pose.',
    highlight: 'Guidance like a teacher in the room',
  },
  {
    id: 'vags-club',
    pose: 'tree',
    poseName: 'Tree Pose',
    title: '10 Lakh+ Image Dataset',
    description:
      'Partnering with Vags Club and certified yoga instructors, we recorded over 10 lakh (1 million+) images to train our in-house AI on what safe, aligned posture looks like.',
    highlight: 'Built with Vags Club instructors',
  },
  {
    id: 'inayog-course',
    pose: 'lotus',
    poseName: 'Mindful Flow',
    title: 'Inayog · Jan 2027',
    description:
      'Our inaugural 8-week course for back and neck pain launches January 2027 on web and app—delivering camera-guided sessions and weekly posture progress reports.',
    highlight: '8-week guided recovery course',
  },
];

export default function Courses({
  scrollY,
  onLearnMore,
  onInterested,
  onNotifyMe,
}) {
  const mountainShift = Math.min(Math.max((scrollY - 900) * 0.05, -20), 35);
  const cliffShift = Math.min(Math.max((scrollY - 900) * 0.08, -25), 50);

  // Only one card is flipped at a time; hovering or clicking another returns the previous card to normal
  const [activeFlippedId, setActiveFlippedId] = useState(null);

  return (
    <section id="courses" className="courses">
      {/* Preserved Full-bleed Illustrated Mountain & Cliff Landscape */}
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

          <rect width="1920" height="1900" fill="url(#skyWarm)" />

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
          <path
            d="M0,305 C320,235 660,280 1020,265 C1380,250 1650,230 1920,262 L1920,860 L0,860 Z"
            fill="#E4D4B5"
            opacity="0.78"
          />

          <g fill="#F0E7D0" opacity="0.74">
            <path d="M-40,615 Q80,435 240,515 Q360,455 460,540 Q580,505 690,590 L690,760 L-40,760 Z" />
            <path d="M510,625 Q650,505 790,575 Q920,540 1050,620 L1050,780 L510,780 Z" opacity="0.65" />
            <path d="M1260,595 Q1430,490 1610,565 Q1760,510 1940,585 L1940,800 L1260,800 Z" opacity="0.58" />
          </g>

          <g style={{ transform: `translate3d(0, ${mountainShift}px, 0)` }}>
            <polygon points="-40,850 250,560 420,650 510,630 730,850" fill="#947896" />
            <polygon points="250,560 330,725 510,630 730,850 220,850" fill="#7E6280" opacity="0.72" />
            <polygon points="1350,910 1660,695 1785,715 1940,610 1940,1040 1200,1040" fill="#977B98" />
            <polygon points="1660,695 1730,840 1940,730 1940,1040 1440,1040" fill="#7A5F7C" opacity="0.78" />
            <path
              d="M520,845 L760,715 L940,780 L1180,700 L1460,835 L1920,765 L1920,1180 L520,1180 Z"
              fill="#6C5A70"
              opacity="0.88"
            />
            <ellipse cx="1095" cy="878" rx="150" ry="18" fill="#F0E8CE" opacity="0.75" />
          </g>

          <g fill="none" stroke="#856F80" strokeWidth="2.4" strokeLinecap="round">
            <path d="M1618,465 Q1628,455 1635,467 Q1643,456 1653,465" />
            <path d="M1745,432 Q1753,424 1759,434 Q1766,425 1774,432" />
          </g>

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

          <g style={{ transform: `translate3d(0, ${cliffShift}px, 0)` }}>
            <path
              d="M-20,730 L120,765 L320,710 L585,606 L665,584 L710,606 L755,678 L715,748 L738,815 L690,910 L635,1015 L590,1150 L-20,1150 Z"
              fill="url(#cliffGrad)"
            />
            <polygon points="160,780 585,606 665,584 615,665 360,765" fill="#2B4F4C" opacity="0.55" />
            <polygon points="420,770 665,584 710,606 745,682 675,798 530,830" fill="#142A2A" opacity="0.7" />
            <path
              d="M0,615 L25,665 L10,675 L45,735 L18,745 L65,815 L25,825 L85,905 L0,920 Z"
              fill="#132B2B"
            />

            <g transform="translate(525, 438) scale(1.16)" fill="#183131">
              <path d="M62,139 L12,163 L4,166 L14,169 L68,145 Z" />
              <path d="M70,136 L108,122 L119,144 L125,146 L120,151 L110,149 L99,132 L72,143 Z" />
              <path d="M62,139 C68,126 74,113 75,98 C75,89 72,82 66,76 L76,72 C85,81 88,94 83,109 C79,122 75,131 72,140 Z" />
              <circle cx="67" cy="69" r="8.2" />
              <path d="M60,67 C48,68 41,76 46,86 C40,80 37,67 47,61 C53,57 59,60 63,64 Z" />
              <path d="M68,81 C54,68 41,54 27,40 C25,38 28,35 31,38 C46,50 60,63 73,75 Z" />
              <path d="M72,78 C59,63 47,47 35,31 C33,29 36,26 39,29 C53,43 65,58 77,73 Z" />
            </g>
          </g>

          <path
            d="M0,990 C240,1000 480,1040 760,1060 C1060,1080 1380,1040 1680,1050 C1790,1054 1865,1065 1920,1076 L1920,1900 L0,1900 Z"
            fill="url(#forestFade)"
          />
          <rect y="1460" width="1920" height="440" fill="#132B2B" />
        </svg>
      </div>

      {/* Foreground Content: Static 4 Side-by-Side Yoga Posture Flashcards */}
      <div className="courses__content site-container">
        <div className="courses__top-area courses__top-area--full">
          <div className="flashcards-header-row">
            <div>
              <h2 className="courses__heading">YOGAFLOW</h2>
              <p className="flashcards-subtitle">
                <span className="flashcards-hint-desktop">
                  Hover or click any posture card to flip &amp; read
                </span>
                <span className="flashcards-hint-touch">
                  Tap any posture card to flip &amp; read
                </span>
              </p>
            </div>
          </div>

          {/* Static 4-Column Grid */}
          <div className="flashcards-static-grid">
            {FLASHCARDS.map((card) => {
              const isFlipped = activeFlippedId === card.id;
              return (
                <article
                  key={card.id}
                  className={`course-flip-card course-flip-card--static ${
                    isFlipped ? 'is-flipped' : ''
                  }`}
                  onMouseEnter={() => {
                    if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
                      setActiveFlippedId(card.id);
                    }
                  }}
                  onMouseLeave={() => {
                    if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
                      setActiveFlippedId((prev) => (prev === card.id ? null : prev));
                    }
                  }}
                  onClick={() => {
                    setActiveFlippedId((prev) =>
                      prev === card.id ? null : card.id
                    );
                  }}
                >
                  <div className="course-flip-card__inner">
                    {/* Front: Yoga Posture */}
                    <div className="course-flip-card__face course-flip-card__front">
                      <div className="course-card__inner">
                        <div className="course-flip-card__top">
                          <span className="course-flip-card__pose-tag">
                            {card.poseName}
                          </span>
                          <button
                            type="button"
                            className="course-flip-card__btn"
                            onClick={(e) => {
                              e.stopPropagation();
                              setActiveFlippedId((prev) =>
                                prev === card.id ? null : card.id
                              );
                            }}
                          >
                            Flip ↻
                          </button>
                        </div>

                        <div className="course-flip-card__illustration">
                          <PostureIllustration pose={card.pose} />
                        </div>

                        <div>
                          <h3 className="course-card__title">{card.title}</h3>
                          <p className="course-flip-card__cue">
                            <span className="flashcards-hint-desktop">
                              Hover or click to flip
                            </span>
                            <span className="flashcards-hint-touch">
                              Tap to flip
                            </span>
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Back: YogaFlow Description Content */}
                    <div className="course-flip-card__face course-flip-card__back">
                      <div className="course-card__inner course-card__inner--back">
                        <div className="course-flip-card__top">
                          <span className="course-flip-card__badge">
                            {card.highlight}
                          </span>
                          <button
                            type="button"
                            className="course-flip-card__btn"
                            onClick={(e) => {
                              e.stopPropagation();
                              setActiveFlippedId(null);
                            }}
                          >
                            Pose ↻
                          </button>
                        </div>

                        <div className="course-flip-card__back-body">
                          <h3 className="course-card__title">{card.title}</h3>
                          <p className="course-card__desc course-card__desc--wide">
                            {card.description}
                          </p>
                        </div>

                        <button
                          type="button"
                          className="plum-pill-btn"
                          onClick={(e) => {
                            e.stopPropagation();
                            onLearnMore();
                          }}
                        >
                          Learn More
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Bottom Full-Width Dual-Column Card */}
        <div className="courses__wide-card">
          <div className="courses__wide-inner">
            <div className="courses__wide-col">
              <h3 className="courses__wide-title">Inayog · Launching Jan 2027</h3>
              <p className="courses__wide-desc">
                Our first 8-week AI-guided course for back and neck pain, trained on
                10 lakh+ images with Vags Club instructors.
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
              <h3 className="courses__wide-title">Join the Early Access List</h3>
              <p className="courses__wide-desc">
                Practise in front of your camera with real-time posture correction and
                weekly progress reports.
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
