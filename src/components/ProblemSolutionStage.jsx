import React, { useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { SocialIcons } from './Icons';
import charLeftImg from '../assets/characters/char-left.png';
import charRightImg from '../assets/characters/char-right.png';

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
    tag: 'Solution 1 of 4 · Introducing YOGA Flow',
    quote:
      '“Oh, dealing with back & neck posture issues? Try YOGA Flow! We bring authentic Rishikesh yoga straight to your home—aimed first at desk-hour pain.”',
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
      '“With certified Vags Club instructors, we built a dataset of over 10 lakh (1 million+) images so YOGA Flow guides you like a teacher in the room.”',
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
    <img
      src={charLeftImg}
      alt="Practitioner sharing back and neck posture problems"
      className="stage-char-img"
    />
  );
}

function GuideCharacter() {
  return (
    <img
      src={charRightImg}
      alt="YOGA Flow guide introducing YOGA Flow and AI posture correction"
      className="stage-char-img"
    />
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
            end: '+=3400',
            pin: true,
            scrub: 0.5,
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
      style={{ '--about-bg': '#F4EFE6' }}
    >
      <div className="site-container convo-stage__container">
        <div className="convo-stage__header">
          <h2 className="convo-stage__heading">
            {isSolution ? 'THE SOLUTION' : 'THE PROBLEM'}
          </h2>
          <p className="convo-stage__sub">
            {isSolution
              ? 'YOGA Flow’s guide steps in to answer every posture challenge:'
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

      {/* Layered organic wave transition into Courses (Sea Moss #5A7863) */}
      <div className="convo-stage__bottom-wave" aria-hidden="true">
        <svg viewBox="0 0 1920 120" preserveAspectRatio="none">
          <path
            d="M0,48 C280,104 620,16 980,62 C1320,104 1620,24 1920,58 L1920,120 L0,120 Z"
            fill="rgba(208, 219, 210, 0.45)"
          />
          <path
            d="M0,74 C340,34 680,108 1060,64 C1380,26 1660,92 1920,70 L1920,120 L0,120 Z"
            fill="#5A7863"
          />
        </svg>
      </div>
    </section>
  );
}
