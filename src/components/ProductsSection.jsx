import React from 'react';
import inayogDemoVideo from '../assets/inayog-demo.mp4';

const INAYOG_HIGHLIGHTS = [
  'Real-time camera joint tracking & live posture cues',
  'Trained on 10 lakh+ images with certified Vags Club instructors',
  'Weekly posture progress reports across 8 guided weeks',
];

export default function ProductsSection({ onEarlyAccessClick }) {
  return (
    <section
      id="our-products"
      className="products-section"
      aria-labelledby="our-products-heading"
    >
      <div className="site-container products-section__inner">
        {/* Left: Copy */}
        <div className="products-section__copy">
          <span className="products-section__eyebrow">Our Products</span>

          <h2 id="our-products-heading" className="products-section__title">
            Inayog
          </h2>

          <p className="products-section__meta">
            First Product · 8-Week Guided Course · Launching Jan 2027
          </p>

          <p className="products-section__desc">
            Inayog is our inaugural AI-guided yoga course designed specifically
            for desk-hour back and neck pain. Practise in front of your phone or
            laptop camera while our AI tracks your joints in real time, flags
            posture mistakes, and guides every pose like a teacher in the room.
          </p>

          <ul className="products-section__list">
            {INAYOG_HIGHLIGHTS.map((item) => (
              <li key={item}>
                <span className="products-section__check" aria-hidden="true">
                  ✓
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="products-section__actions">
            <button
              type="button"
              className="products-section__btn"
              onClick={onEarlyAccessClick}
            >
              Join Early Access
            </button>
          </div>
        </div>

        {/* Right: Continuous Looping Demo Video */}
        <div className="products-section__media">
          <div className="products-section__video-frame">
            <video
              className="products-section__video"
              src={inayogDemoVideo}
              autoPlay
              loop
              muted
              playsInline
              preload="metadata"
              aria-label="Inayog live AI posture correction demo video"
            />
            <span className="products-section__video-badge">
              <span className="products-section__live-dot" aria-hidden="true" />
              Live Demo
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
