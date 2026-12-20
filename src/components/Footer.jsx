import React, { useId, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { VijnanaLogo } from './Icons';

gsap.registerPlugin(useGSAP, ScrollTrigger);

const CURRENT_YEAR = new Date().getFullYear();

const INK = '#25221e';
const PAPER = '#faf7f2';
const ACCENT = '#8a6f52';
const BASE = 240;
const GROUND = 246;

const LETTERS = [
  ['Y', 200],
  ['O', 350],
  ['G', 507],
  ['A', 660],
  ['F', 867],
  ['L', 987],
  ['O', 1125],
  ['W', 1305],
];

/** A doodled limb: a thick ink stroke with a cream paper core, like a hand-drawn outline. */
function Limb({ d, w = 15 }) {
  return (
    <>
      <path
        d={d}
        stroke={INK}
        strokeWidth={w}
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <path
        d={d}
        stroke={PAPER}
        strokeWidth={w - 7}
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </>
  );
}

function Head({ x, y, r = 14, sleepy = false }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill={PAPER} stroke={INK} strokeWidth="3.5" />
      {sleepy ? (
        <path
          d={`M${x - 7} ${y} q3 3 6 0 M${x + 1} ${y} q3 3 6 0`}
          stroke={INK}
          strokeWidth="2.2"
          fill="none"
          strokeLinecap="round"
        />
      ) : (
        <>
          <circle cx={x - 4.5} cy={y - 1} r="1.9" fill={INK} />
          <circle cx={x + 4.5} cy={y - 1} r="1.9" fill={INK} />
          <path
            d={`M${x - 4} ${y + 5} q4 3.5 8 0`}
            stroke={INK}
            strokeWidth="2"
            fill="none"
            strokeLinecap="round"
          />
        </>
      )}
    </g>
  );
}

function DoodleWordmark() {
  const uid = useId().replace(/:/g, '');
  const drybrushId = `yf-drybrush-${uid}`;
  const wobbleId = `yf-wobble-${uid}`;
  const clipId = `yf-brush-reveal-${uid}`;

  return (
    <svg
      data-doodle
      viewBox="0 0 1560 300"
      className="doodle-wordmark-svg"
      role="img"
      aria-labelledby={`doodle-title-${uid}`}
    >
      <title id={`doodle-title-${uid}`}>
        YogaFlow, in big brushed letters. A doodled crew does yoga around them: one
        person in tree pose, one meditating on top of the O, one napping in savasana on
        the F, and one in downward dog at the end.
      </title>
      <defs>
        <filter id={drybrushId} x="-3%" y="-10%" width="106%" height="120%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.035"
            numOctaves="2"
            seed="4"
            result="edgeNoise"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="edgeNoise"
            scale="7"
            xChannelSelector="R"
            yChannelSelector="G"
            result="rough"
          />
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.0025 0.22"
            numOctaves="2"
            seed="11"
            result="streaks"
          />
          <feColorMatrix
            in="streaks"
            type="matrix"
            values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -22 0 0 0 14.6"
            result="bristles"
          />
          <feComposite in="rough" in2="bristles" operator="in" result="brushed" />
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.9"
            numOctaves="1"
            seed="2"
            result="grain"
          />
          <feColorMatrix
            in="grain"
            type="matrix"
            values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -22 0 0 0 15.2"
            result="specks"
          />
          <feComposite in="brushed" in2="specks" operator="in" />
        </filter>
        <filter id={wobbleId}>
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.04"
            numOctaves="1"
            seed="6"
            result="n"
          />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="2.6" />
        </filter>
        <clipPath id={clipId}>
          <rect data-brush x="0" y="0" width="1560" height="300" />
        </clipPath>
      </defs>

      {/* Ground */}
      <g
        data-ground
        filter={`url(#${wobbleId})`}
        stroke={INK}
        strokeLinecap="round"
        fill="none"
      >
        <path
          d={`M18 ${GROUND} C 260 ${GROUND - 3}, 520 ${GROUND + 3}, 780 ${GROUND} S 1300 ${GROUND - 2}, 1548 ${GROUND + 1}`}
          strokeWidth="3.5"
        />
        {[96, 250, 610, 742, 1020, 1188, 1395].map((x, i) => (
          <ellipse
            key={x}
            cx={x}
            cy={GROUND + 13 + (i % 2) * 4}
            rx={5 + (i % 3)}
            ry={3.5}
            strokeWidth="2.4"
          />
        ))}
        {[180, 470, 900, 1240].map((x) => (
          <path
            key={x}
            d={`M${x} ${GROUND} l-4 -12 M${x + 5} ${GROUND} l1 -15 M${x + 10} ${GROUND} l5 -11`}
            strokeWidth="2.4"
          />
        ))}
      </g>

      {/* Wordmark brushed on */}
      <g clipPath={`url(#${clipId})`}>
        <g
          filter={`url(#${drybrushId})`}
          fill={INK}
          fontFamily="'Anybody', system-ui, sans-serif"
          fontWeight={800}
          fontSize={212}
          style={{ fontStretch: '100%' }}
          textAnchor="middle"
        >
          {LETTERS.map(([ch, x], i) => (
            <text key={i} x={x} y={BASE}>
              {ch}
            </text>
          ))}
        </g>
      </g>

      {/* Yoga Doodle Crew */}
      <g filter={`url(#${wobbleId})`}>
        {/* Tree pose on a mat, left of the Y */}
        <g data-crew>
          <g className="yf-doodle yf-sway">
            <rect
              x="20"
              y={GROUND - 7}
              width="86"
              height="8"
              rx="4"
              fill={ACCENT}
              stroke={INK}
              strokeWidth="2.5"
            />
            <Limb d={`M62 ${GROUND - 6} L62 166`} />
            <Limb d="M62 168 L96 186 L66 199" />
            <Limb d="M62 168 L62 116" w={19} />
            <Limb d="M54 122 L42 86 L62 58 M70 122 L82 86 L62 58" w={12} />
            <Head x={62} y={100} />
          </g>
        </g>

        {/* Meditating, floating on top of the first O */}
        <g data-crew>
          <g className="yf-doodle yf-float">
            <circle
              cx="350"
              cy="38"
              r="24"
              fill="none"
              stroke={ACCENT}
              strokeWidth="3"
              strokeDasharray="4 6"
            />
            <Limb d="M318 86 Q350 70 382 86 Q350 96 318 86" w={14} />
            <Limb d="M350 82 L350 52" w={19} />
            <Limb d="M342 58 L322 80 M358 58 L378 80" w={11} />
            <Head x={350} y={38} />
          </g>
        </g>

        {/* Savasana on the F, with z's */}
        <g data-crew>
          <g className="yf-doodle">
            <Limb d="M826 84 L880 84 L916 86" w={15} />
            <Limb d="M840 86 L862 92" w={10} />
            <Head x={812} y={80} sleepy />
            <g
              className="yf-zzz"
              fill={INK}
              fontFamily="'Anybody', sans-serif"
              fontWeight={700}
            >
              <text x="826" y="54" fontSize="18">
                z
              </text>
              <text x="840" y="38" fontSize="24">
                z
              </text>
              <text x="858" y="18" fontSize="30">
                z
              </text>
            </g>
          </g>
        </g>

        {/* Downward dog at the end of the W */}
        <g data-crew>
          <g className="yf-doodle yf-breathe">
            <rect
              x="1404"
              y={GROUND - 7}
              width="146"
              height="8"
              rx="4"
              fill={ACCENT}
              stroke={INK}
              strokeWidth="2.5"
            />
            <Limb d={`M1420 ${GROUND - 6} L1442 204`} w={12} />
            <Limb d="M1442 204 L1482 162" w={19} />
            <Limb d={`M1482 162 L1536 ${GROUND - 6}`} w={15} />
            <Head x={1430} y={214} r={13} />
          </g>
        </g>
      </g>
    </svg>
  );
}

export default function Footer({
  onOpenYoungYogis,
  onNavigateAbout,
  onNavigateContact,
  onNavigateHomeSection,
}) {
  const root = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: '[data-doodle]',
            start: 'top 90%',
            once: true,
          },
        });
        tl.fromTo(
          '[data-brush]',
          { attr: { width: 0 } },
          { attr: { width: 1560 }, duration: 1.1, ease: 'power2.inOut' }
        )
          .from(
            '[data-crew]',
            {
              autoAlpha: 0,
              y: 24,
              scale: 0.7,
              transformOrigin: '50% 100%',
              duration: 0.6,
              stagger: 0.14,
              ease: 'back.out(2)',
            },
            '-=0.35'
          )
          .from('[data-ground]', { autoAlpha: 0, duration: 0.6 }, 0.2);
      });
      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    <footer ref={root} className="doodle-footer">
      <div className="site-container doodle-footer__top">
        <div className="doodle-footer__brand">
          <VijnanaLogo size="md" />
        </div>

        <nav className="doodle-footer__nav" aria-label="Footer">
          <button
            type="button"
            onClick={() =>
              onNavigateHomeSection
                ? onNavigateHomeSection('home')
                : window.scrollTo({ top: 0, behavior: 'smooth' })
            }
          >
            Home
          </button>
          <button
            type="button"
            onClick={() =>
              onNavigateAbout
                ? onNavigateAbout()
                : onNavigateHomeSection?.('about')
            }
          >
            About
          </button>
          <button type="button" onClick={onNavigateContact}>
            Contact Us
          </button>
          {onOpenYoungYogis && (
            <button type="button" onClick={onOpenYoungYogis}>
              Abhyasas for Young Yogis
            </button>
          )}
        </nav>
      </div>

      <div className="doodle-footer__art-wrap">
        <DoodleWordmark />
      </div>

      <div className="site-container doodle-footer__bottom">
        <p>© {CURRENT_YEAR} Yoga Flow Private Limited. Partnered with Vags Club.</p>
        <div className="doodle-footer__links">
          <a
            href="https://www.instagram.com/yogaflow_co/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Instagram (@Yogaflow_co)
          </a>
          <a href="mailto:gaurparth32@gmail.com">gaurparth32@gmail.com</a>
        </div>
      </div>
    </footer>
  );
}
