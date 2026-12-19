import React, { useState } from 'react';
import poseWarrior2 from '../assets/poses/pose-warrior2.png';
import poseCobra from '../assets/poses/pose-cobra.png';
import poseTree from '../assets/poses/pose-tree.png';
import poseLotus from '../assets/poses/pose-lotus.png';

const POSE_IMAGES = {
  warrior2: poseWarrior2,
  cobra: poseCobra,
  tree: poseTree,
  lotus: poseLotus,
};

function PostureIllustration({ pose, poseName }) {
  return (
    <img
      src={POSE_IMAGES[pose]}
      alt={poseName}
      loading="lazy"
      decoding="async"
      className="flashcard-pose-img"
    />
  );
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
          viewBox="0 0 1920 1080"
          preserveAspectRatio="xMidYMid slice"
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

          <rect width="1920" height="1080" fill="url(#skyWarm)" />

          <path
            d="M0,0 L1920,0 L1920,120 C1730,78 1520,76 1320,118 C1120,158 910,114 700,82 C460,44 210,90 0,132 Z"
            fill="#D9E4DC"
          />
          <path
            d="M0,128 C230,62 480,50 720,96 C950,138 1130,58 1360,80 C1580,100 1760,128 1920,104 L1920,240 L0,240 Z"
            fill="#EDE5CE"
            opacity="0.72"
          />
          <path
            d="M0,200 C280,100 590,104 860,164 C1130,222 1400,84 1690,104 C1800,112 1870,134 1920,152 L1920,360 L0,360 Z"
            fill="#E3D4B6"
          />
          <path
            d="M0,225 C320,175 660,206 1020,196 C1380,186 1650,170 1920,194 L1920,620 L0,620 Z"
            fill="#E4D4B5"
            opacity="0.78"
          />

          <g fill="#F0E7D0" opacity="0.74">
            <path d="M-40,420 Q80,295 240,350 Q360,308 460,368 Q580,342 690,402 L690,540 L-40,540 Z" />
            <path d="M510,428 Q650,342 790,392 Q920,368 1050,424 L1050,550 L510,550 Z" opacity="0.65" />
            <path d="M1260,406 Q1430,332 1610,384 Q1760,346 1940,398 L1940,560 L1260,560 Z" opacity="0.58" />
          </g>

          <g style={{ transform: `translate3d(0, ${mountainShift}px, 0)` }}>
            <polygon points="-40,620 250,385 420,460 510,444 730,620" fill="#947896" />
            <polygon points="250,385 330,520 510,444 730,620 220,620" fill="#7E6280" opacity="0.72" />
            <polygon points="1350,670 1660,485 1785,502 1940,415 1940,780 1200,780" fill="#977B98" />
            <polygon points="1660,485 1730,605 1940,515 1940,780 1440,780" fill="#7A5F7C" opacity="0.78" />
            <path
              d="M520,620 L760,505 L940,560 L1180,492 L1460,610 L1920,550 L1920,900 L520,900 Z"
              fill="#6C5A70"
              opacity="0.88"
            />
            <ellipse cx="1095" cy="642" rx="150" ry="15" fill="#F0E8CE" opacity="0.68" />
          </g>

          <g fill="none" stroke="#856F80" strokeWidth="2.4" strokeLinecap="round">
            <path d="M1618,325 Q1628,315 1635,327 Q1643,316 1653,325" />
            <path d="M1745,296 Q1753,288 1759,298 Q1766,289 1774,296" />
          </g>

          <g fill="#264040" opacity="0.92">
            <path d="M620,765 L640,685 L660,765 Z" />
            <path d="M675,780 L702,660 L728,780 Z" />
            <path d="M745,770 L765,695 L785,770 Z" />
            <path d="M845,785 L875,665 L905,785 Z" />
            <path d="M1110,790 L1140,650 L1170,790 Z" />
            <path d="M1185,795 L1210,690 L1235,795 Z" />
            <path d="M1265,805 L1300,655 L1335,805 Z" />
            <path d="M1590,800 L1630,635 L1670,800 Z" />
            <path d="M1695,810 L1735,615 L1775,810 Z" />
            <path d="M1795,805 L1845,585 L1895,805 Z" />
          </g>

          <g style={{ transform: `translate3d(0, ${cliffShift}px, 0)` }}>
            <path
              d="M-20,545 L95,575 L245,530 L420,465 L495,505 L535,585 L490,685 L430,820 L-20,820 Z"
              fill="url(#cliffGrad)"
            />
            <polygon points="95,575 420,465 470,520 265,605" fill="#2B4F4C" opacity="0.55" />
            <path
              d="M0,455 L25,505 L10,515 L45,575 L18,585 L65,655 L25,665 L85,745 L0,760 Z"
              fill="#132B2B"
            />
          </g>

          <path
            d="M0,740 C240,750 480,785 760,802 C1060,820 1380,785 1680,794 C1790,798 1865,808 1920,818 L1920,1080 L0,1080 Z"
            fill="url(#forestFade)"
          />
          <rect y="940" width="1920" height="140" fill="#132B2B" />
        </svg>
      </div>

      {/* Foreground Content: Static 4 Side-by-Side Yoga Posture Flashcards */}
      <div className="courses__content site-container">
        <div className="courses__top-area courses__top-area--full">
          <div className="flashcards-header-row">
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
                          <PostureIllustration pose={card.pose} poseName={card.poseName} />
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
              <div className="courses__wide-copy">
                <h3 className="courses__wide-title">Inayog · Launching Jan 2027</h3>
                <p className="courses__wide-desc">
                  Our first 8-week AI-guided course for back and neck pain, trained on
                  10 lakh+ images with Vags Club instructors.
                </p>
              </div>
              <button
                type="button"
                className="plum-pill-btn"
                onClick={onInterested}
              >
                I’m Interested
              </button>
            </div>

            <div className="courses__wide-col">
              <div className="courses__wide-copy">
                <h3 className="courses__wide-title">Join the Early Access List</h3>
                <p className="courses__wide-desc">
                  Practise in front of your camera with real-time posture correction and
                  weekly progress reports.
                </p>
              </div>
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
