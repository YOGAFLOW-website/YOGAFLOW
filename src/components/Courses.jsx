import React, { useState } from 'react';
import poseWarrior2 from '../assets/poses/pose-warrior2.png';
import poseCobra from '../assets/poses/pose-cobra.png';
import poseTree from '../assets/poses/pose-tree.png';
import poseLotus from '../assets/poses/pose-lotus.png';
import yogaflowWordmarkWhite from '../assets/yogaflow-wordmark-white.png';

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
      'Born in Rishikesh in August 2025, YOGA Flow brings authentic Indian yoga straight into your home—aimed first at relieving back and neck pain caused by 7–8 hour desk days.',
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
  onLearnMore,
  onInterested,
  onNotifyMe,
}) {
  // Only one card is flipped at a time; hovering or clicking another returns the previous card to normal
  const [activeFlippedId, setActiveFlippedId] = useState(null);

  return (
    <section id="courses" className="courses courses--wellness">
      {/* Minimalist Wellness Warm Ambient Backdrop */}
      <div className="courses__wellness-bg" aria-hidden="true">
        <span className="courses__glow courses__glow--left" />
        <span className="courses__glow courses__glow--right" />
        <span className="courses__arch" />
      </div>

      {/* Foreground Content: Static 4 Side-by-Side Yoga Posture Flashcards */}
      <div className="courses__content site-container">
        <div className="courses__top-area courses__top-area--full">
          <div className="flashcards-header-row">
            <h2 className="courses__heading">
              <img
                src={yogaflowWordmarkWhite}
                alt="YOGA Flow"
                className="courses__brand-wordmark"
              />
            </h2>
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
                          Join Early Access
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
                <h3 className="courses__wide-title">
                  <mark className="inayog-highlight">Inayog</mark> · Launching
                  Jan 2027
                </h3>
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
                Join Early Access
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
                Join Early Access
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
