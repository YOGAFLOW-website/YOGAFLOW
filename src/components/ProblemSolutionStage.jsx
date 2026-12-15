import React, { useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { SocialIcons } from './Icons';

gsap.registerPlugin(useGSAP, ScrollTrigger);

const DIALOGUE_STEPS = [
  {
    speaker: 'problem',
    step: '01',
    tag: 'Problem 1 of 4 · Daily Desk Strain',
    quote:
      '“I sit at work for 7 to 8 hours a day, and my back and neck hurt constantly—yet flying to Rishikesh for authentic teachers isn’t possible.”',
  },
  {
    speaker: 'problem',
    step: '02',
    tag: 'Problem 2 of 4 · Recorded Videos Can’t See You',
    quote:
      '“With pre-recorded yoga videos there is no one to guide me, so my posture mistakes go completely unnoticed.”',
  },
  {
    speaker: 'problem',
    step: '03',
    tag: 'Problem 3 of 4 · Classes Miss the Detail',
    quote:
      '“Offline, one teacher can’t watch every student in a full room—and on a small live video tile, nobody can see the angle of my spine or neck.”',
  },
  {
    speaker: 'problem',
    step: '04',
    tag: 'Problem 4 of 4 · Fixed Timings & Wrong Posture',
    quote:
      '“Classes run on fixed times, nobody tracks my weekly progress—and doing a pose wrong can make back or neck pain worse.”',
  },
  {
    speaker: 'solution',
    step: '05',
    tag: 'Solution 1 of 4 · Introducing YogaFlow',
    quote:
      '“Oh, dealing with back & neck posture issues? Try YogaFlow! We bring authentic Rishikesh yoga straight to your home—aimed first at desk-hour pain.”',
  },
  {
    speaker: 'solution',
    step: '06',
    tag: 'Solution 2 of 4 · Real-Time AI Posture Correction',
    quote:
      '“Practise in front of your phone or laptop camera. Our AI tracks your joints in real time, checks every pose, and tells you the moment to adjust.”',
  },
  {
    speaker: 'solution',
    step: '07',
    tag: 'Solution 3 of 4 · 10 Lakh+ Images With Vags Club',
    quote:
      '“With certified Vags Club instructors, we built a dataset of over 10 lakh (1 million+) images so YogaFlow guides you like a teacher in the room.”',
  },
  {
    speaker: 'solution',
    step: '08',
    tag: 'Solution 4 of 4 · Inayog · Launching Jan 2027',
    quote:
      '“Our first 8-week course for back and neck pain, Inayog, guides every session and sends you a weekly progress report.”',
  },
];

function PractitionerCharacter() {
  return (
    <svg
      viewBox="0 0 300 360"
      className="stage-char-svg"
      role="img"
      aria-label="Practitioner sharing back and neck posture problems"
    >
      <circle cx="150" cy="195" r="118" fill="rgba(92, 124, 116, 0.12)" />
      <rect x="44" y="312" width="212" height="11" rx="5.5" fill="#5c7c74" />
      <path
        d="M88,288 C70,292 66,310 84,314 L216,314 C234,310 230,292 212,288 L150,276 Z"
        fill="#2e4a47"
      />
      <path
        d="M116,172 C116,158 130,148 150,148 C170,148 184,158 184,172 L190,284 L110,284 Z"
        fill="#5c7c74"
      />
      <rect x="140" y="126" width="20" height="24" rx="9" fill="#e8b89a" />
      <circle
        cx="150"
        cy="138"
        r="16"
        fill="none"
        stroke="#c96b4b"
        strokeWidth="2.5"
        strokeDasharray="4 4"
      />
      {/* Head facing slightly right toward center */}
      <circle cx="148" cy="102" r="27" fill="#f0c3a6" />
      <path
        d="M121,100 C121,78 135,69 152,69 C168,69 177,82 175,98 C166,89 154,86 140,89 C132,91 126,95 121,100 Z"
        fill="#1c2a29"
      />
      <path d="M137,102 Q142,100 146,102" stroke="#1c2a29" strokeWidth="2" fill="none" strokeLinecap="round" />
      <path d="M156,102 Q160,100 164,102" stroke="#1c2a29" strokeWidth="2" fill="none" strokeLinecap="round" />
      {/* Open speaking mouth */}
      <ellipse cx="154" cy="115" rx="4.5" ry="3.2" fill="#8c543e" />

      <path
        d="M180,178 L200,198 L172,144"
        fill="none"
        stroke="#e8b89a"
        strokeWidth="14"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M120,178 L96,232 L110,282"
        fill="none"
        stroke="#e8b89a"
        strokeWidth="14"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function GuideCharacter() {
  return (
    <svg
      viewBox="0 0 300 360"
      className="stage-char-svg"
      role="img"
      aria-label="YogaFlow guide introducing YogaFlow and AI posture correction"
    >
      <circle cx="150" cy="195" r="118" fill="rgba(61, 93, 86, 0.14)" />
      <rect x="44" y="312" width="212" height="11" rx="5.5" fill="#132b2b" />
      <path
        d="M88,288 C70,292 66,310 84,314 L216,314 C234,310 230,292 212,288 L150,276 Z"
        fill="#132b2b"
      />
      <path
        d="M116,172 C116,158 130,148 150,148 C170,148 184,158 184,172 L190,284 L110,284 Z"
        fill="#3d5d56"
      />
      <rect x="140" y="126" width="20" height="24" rx="9" fill="#eab998" />
      <circle
        cx="150"
        cy="138"
        r="16"
        fill="none"
        stroke="#4ade94"
        strokeWidth="2.5"
      />
      <circle cx="150" cy="102" r="27" fill="#f2c4a6" />
      <circle cx="150" cy="68" r="12.5" fill="#132b2b" />
      <path
        d="M123,98 C123,78 136,71 150,71 C164,71 177,78 177,98 C166,88 158,85 150,85 C142,85 134,88 123,98 Z"
        fill="#132b2b"
      />
      <path d="M136,102 Q140,105 144,102" stroke="#132b2b" strokeWidth="2" fill="none" strokeLinecap="round" />
      <path d="M156,102 Q160,105 164,102" stroke="#132b2b" strokeWidth="2" fill="none" strokeLinecap="round" />
      {/* Friendly speaking smile */}
      <path d="M140,114 Q147,120 155,114" stroke="#8c543e" strokeWidth="2.2" fill="none" strokeLinecap="round" />

      <path
        d="M118,178 L84,194 L68,172"
        fill="none"
        stroke="#eab998"
        strokeWidth="14"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M182,178 L210,214 L192,228"
        fill="none"
        stroke="#eab998"
        strokeWidth="14"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function ProblemSolutionStage() {
  const sectionRef = useRef(null);
  const leftCharRef = useRef(null);
  const rightCharRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [cloudVisible, setCloudVisible] = useState(false);

  useGSAP(
    () => {
      const section = sectionRef.current;
      const leftChar = leftCharRef.current;
      const rightChar = rightCharRef.current;
      if (!section || !leftChar || !rightChar) return;

      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.set(leftChar, { x: '-40vw', autoAlpha: 0 });
        gsap.set(rightChar, { x: '40vw', autoAlpha: 0 });

        // Left character slides in from the left as the slide enters view
        gsap.to(leftChar, {
          x: 0,
          autoAlpha: 1,
          duration: 0.75,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 60%',
            toggleActions: 'play none none reverse',
          },
        });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: '+=2800',
            pin: true,
            scrub: 0.35,
            anticipatePin: 1,
            onUpdate: (self) => {
              const p = self.progress;
              if (p < 0.04) {
                setCloudVisible(false);
                setActiveIndex(0);
              } else if (p < 0.48) {
                setCloudVisible(true);
                const idx = Math.min(3, Math.floor(((p - 0.04) / 0.44) * 4));
                setActiveIndex(idx);
              } else if (p < 0.58) {
                setCloudVisible(false);
                setActiveIndex(4);
              } else {
                setCloudVisible(true);
                const idx = 4 + Math.min(3, Math.floor(((p - 0.58) / 0.42) * 4));
                setActiveIndex(idx);
              }
            },
          },
        });

        // 1. Hold while Left character states all 4 problems (0.00 -> 0.48)
        tl.to({}, { duration: 0.48 })
          // 2. After all problems are stated, Right character slides in from the right (0.48 -> 0.58)
          .to(rightChar, {
            x: 0,
            autoAlpha: 1,
            duration: 0.1,
            ease: 'power3.out',
          })
          // 3. Hold while Right character states all 4 solutions (0.58 -> 1.00)
          .to({}, { duration: 0.42 });
      });

      mm.add('(prefers-reduced-motion: reduce)', () => {
        setCloudVisible(true);
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  const current = DIALOGUE_STEPS[activeIndex];
  const isSolution = current.speaker === 'solution';

  return (
    <section
      ref={sectionRef}
      id="about"
      className={`about convo-stage ${isSolution ? 'is-solution-phase' : 'is-problem-phase'}`}
      style={{ '--about-bg': '#F4F5E4' }}
    >
      <div className="site-container convo-stage__container">
        <div className="convo-stage__header">
          <h2 className="convo-stage__heading">
            {isSolution ? 'THE SOLUTION' : 'THE PROBLEM'}
          </h2>
          <p className="convo-stage__sub">
            {isSolution
              ? 'YogaFlow’s guide steps in to answer every posture challenge:'
              : 'Scroll as he shares every challenge from his daily practice:'}
          </p>
        </div>

        {/* Cloud Speech Bubble pointing directly to the active speaker's mouth */}
        <div className="cloud-wrap">
          <div
            key={current.step}
            className={`cloud-bubble ${
              isSolution ? 'cloud-bubble--right' : 'cloud-bubble--left'
            } ${cloudVisible ? 'is-visible' : 'is-hidden'}`}
            aria-live="polite"
          >
            {/* Fluffy Cloud Lobes */}
            <span className="cloud-lobe cloud-lobe--1" aria-hidden="true" />
            <span className="cloud-lobe cloud-lobe--2" aria-hidden="true" />
            <span className="cloud-lobe cloud-lobe--3" aria-hidden="true" />
            <span className="cloud-lobe cloud-lobe--4" aria-hidden="true" />

            <div className="cloud-bubble__content">
              <p className="cloud-bubble__quote">{current.quote}</p>
            </div>

            {/* Trailing Cloud Puffs pointing toward the speaker's mouth */}
            <div
              className={`cloud-trail ${
                isSolution ? 'cloud-trail--right' : 'cloud-trail--left'
              }`}
              aria-hidden="true"
            >
              <span className="cloud-puff cloud-puff--lg" />
              <span className="cloud-puff cloud-puff--md" />
              <span className="cloud-puff cloud-puff--sm" />
            </div>
          </div>
        </div>

        {/* Both Characters on the Same Slide */}
        <div className="convo-stage__actors">
          <div ref={leftCharRef} className="convo-actor-slot">
            <div
              className={`convo-actor convo-actor--left ${
                !isSolution ? 'is-speaking' : 'is-listening'
              }`}
            >
              <PractitionerCharacter />
            </div>
          </div>

          <div ref={rightCharRef} className="convo-actor-slot">
            <div
              className={`convo-actor convo-actor--right ${
                isSolution ? 'is-speaking' : 'is-listening'
              }`}
            >
              <GuideCharacter />
            </div>
          </div>
        </div>
      </div>

      <div className="about__social-rail convo-stage__socials">
        <SocialIcons direction="vertical" variant="about" />
      </div>

      {/* Preserved organic wave transition into Courses landscape (#D9E4DC) */}
      <div className="convo-stage__bottom-wave" aria-hidden="true">
        <svg viewBox="0 0 1920 110" preserveAspectRatio="none">
          <path
            d="M0,52 C260,18 540,92 860,60 C1160,30 1440,16 1710,56 C1805,70 1875,76 1920,68 L1920,110 L0,110 Z"
            fill="#D9E4DC"
          />
        </svg>
      </div>
    </section>
  );
}
