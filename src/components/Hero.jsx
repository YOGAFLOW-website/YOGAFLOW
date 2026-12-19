import React from 'react';
import heroBg from '../assets/hero-rishikesh.jpg';
import { VijnanaLogo } from './Icons';

export default function Hero({ scrollY, onJoinClick, onAboutClick, onContactClick }) {
  const parallaxBg = Math.min(scrollY * 0.25, 160);
  const parallaxText = Math.min(scrollY * 0.14, 90);

  return (
    <section id="home" className="hero">
      {/* Parallax atmospheric background painting */}
      <div
        className="hero__bg-wrap"
        style={{ transform: `translate3d(0, ${parallaxBg}px, 0) scale(1.08)` }}
      >
        <img
          src={heroBg}
          alt="Meditating yogi overlooking the Ganga river, suspension bridge, and temple ghats in Rishikesh"
          className="hero__bg-img"
        />
        <div className="hero__scrim" />
      </div>

      <div className="hero__stage">
        {/* Top Navigation */}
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

        {/* Center Hero Title */}
        <div
          className="hero__center"
          style={{ transform: `translate3d(0, ${parallaxText}px, 0)` }}
        >
          <h1 className="hero__title">YOGAFLOW</h1>
          <p className="hero__subtitle">Yoga for a Complete You</p>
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

      {/* Multi-layered Organic Wave Divider placed below the 100svh fold */}
      <div className="hero__waves" aria-hidden="true">
        <svg
          viewBox="0 0 1920 260"
          preserveAspectRatio="none"
          className="hero__waves-svg"
        >
          {/* Back translucent sage-taupe wave */}
          <path
            d="M0,165 C180,145 270,38 440,56 C620,75 760,175 980,175 C1240,175 1440,86 1640,95 C1770,101 1855,140 1920,168 L1920,260 L0,260 Z"
            fill="rgba(136, 136, 122, 0.56)"
          />
          {/* Middle translucent light-taupe wave */}
          <path
            d="M0,218 C210,165 360,82 560,96 C780,111 940,175 1170,152 C1390,130 1560,96 1720,116 C1810,127 1875,162 1920,196 L1920,260 L0,260 Z"
            fill="rgba(176, 174, 157, 0.62)"
          />
          {/* Front solid warm-cream wave */}
          <path
            d="M0,126 C185,152 345,204 535,202 C770,199 980,74 1275,74 C1530,74 1745,134 1920,198 L1920,260 L0,260 Z"
            fill="#F4F5E4"
          />
        </svg>
      </div>
    </section>
  );
}
