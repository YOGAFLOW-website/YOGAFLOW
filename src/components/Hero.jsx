import React from 'react';
import heroBg from '../assets/hero-sunrise.jpg';
import yogaflowWordmark from '../assets/yogaflow-wordmark.png';
import { VijnanaLogo } from './Icons';

export default function Hero({ scrollY, onJoinClick, onAboutClick, onContactClick }) {
  const parallaxBg = Math.min(scrollY * 0.22, 120);
  const parallaxText = Math.min(scrollY * 0.1, 56);

  return (
    <section id="home" className="hero hero--wellness">
      {/* Full-bleed background image covering the complete hero section */}
      <div
        className="hero__bg-wrap"
        style={{ transform: `translate3d(0, ${parallaxBg}px, 0) scale(1.06)` }}
      >
        <img
          src={heroBg}
          alt="Woman meditating on a terrace overlooking misty mountains and a river at sunrise"
          className="hero__bg-img"
        />
        <div className="hero__scrim" />
      </div>

      <div className="hero__stage">
        {/* Top Minimal Navigation */}
        <header className="hero__nav site-container">
          <VijnanaLogo size="md" />

          <nav className="hero__links" aria-label="Primary Navigation">
            <a href="#home" className="hero__link">
              Home
            </a>
            <a
              href="#/about"
              className="hero__link"
              onClick={(e) => {
                if (onAboutClick) {
                  e.preventDefault();
                  onAboutClick();
                }
              }}
            >
              About
            </a>
            <a
              href="#/contact"
              className="hero__link"
              onClick={(e) => {
                if (onContactClick) {
                  e.preventDefault();
                  onContactClick();
                }
              }}
            >
              Contact
            </a>
          </nav>

          <button
            type="button"
            className="hero__join-btn"
            onClick={onJoinClick}
          >
            Join Now
          </button>
        </header>

        {/* Centered Editorial Title & CTA */}
        <div
          className="hero__center"
          style={{ transform: `translate3d(0, ${parallaxText}px, 0)` }}
        >
          <span className="hero__eyebrow">Rishikesh · Est. 2025</span>
          <h1 className="hero__title">
            <img
              src={yogaflowWordmark}
              alt="YOGA Flow"
              className="hero__title-img"
            />
          </h1>
          <p className="hero__subtitle">Yoga for a Complete You</p>
          <p className="hero__desc">
            Authentic Rishikesh yoga at home, designed for desk-hour back and
            neck relief. Practise in front of your camera with real-time AI
            posture correction trained alongside certified Vags Club
            instructors.
          </p>
          <button
            type="button"
            className="hero__cta-btn"
            onClick={() => {
              document
                .getElementById('courses')
                ?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            Try Our First Product
          </button>
        </div>
      </div>
    </section>
  );
}
