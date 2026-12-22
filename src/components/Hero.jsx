import React from 'react';
import heroRishikeshMan from '../assets/hero-rishikesh-man.jpg';
import yogaflowIcon from '../assets/yogaflow-icon.png';
import yogaflowWordmarkWhite from '../assets/yogaflow-wordmark-white.png';

export default function Hero({
  scrollY = 0,
  onJoinClick,
  onAboutClick,
  onContactClick,
}) {
  const parallaxBg = Math.min(scrollY * 0.14, 70);

  const scrollToHome = (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToProducts = (e) => {
    e.preventDefault();
    document
      .getElementById('our-products')
      ?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="hero hero--editorial">
      {/* Full-bleed background photograph */}
      <div
        className="hero__bg-wrap"
        style={{ transform: `translate3d(0, ${parallaxBg}px, 0) scale(1.02)` }}
      >
        <img
          src={heroRishikeshMan}
          alt="Man seen from behind meditating on a cork yoga mat on a Rishikesh sandstone terrace overlooking the Ganga river and Himalayan foothills at sunrise"
          className="hero__bg-img"
        />
        <div className="hero__scrim" />
      </div>

      <div className="hero__stage">
        {/* Top Minimal Navigation */}
        <header className="hero__nav hero-shell">
          <a href="#home" className="hero-brand" aria-label="YOGA Flow Home">
            <img
              src={yogaflowIcon}
              alt=""
              className="hero-brand__icon"
              aria-hidden="true"
            />
            <img
              src={yogaflowWordmarkWhite}
              alt="YOGA Flow"
              className="hero-brand__wordmark"
            />
          </a>

          <nav className="hero__links" aria-label="Primary Navigation">
            <a href="#home" className="hero__link" onClick={scrollToHome}>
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
              About Us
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
            <a
              href="#our-products"
              className="hero__link"
              onClick={scrollToProducts}
            >
              Our Products
            </a>
          </nav>

          <button
            type="button"
            className="hero__try-btn"
            onClick={onJoinClick}
          >
            Try for free
          </button>
        </header>

        {/* Left-Aligned Hero Content */}
        <div className="hero__body hero-shell">
          <div className="hero__copy">
            <h1 className="hero__headline">
              Rishikesh Yoga
              <br />
              for a Complete You
            </h1>
            <p className="hero__subcopy">
              Authentic yoga at home, designed for desk-hour back and neck
              relief. Practise in front of your camera with real-time AI
              posture correction trained alongside certified Vags Club
              instructors.
            </p>

            <div className="hero__product-cta-row">
              <button
                type="button"
                className="hero__product-btn"
                onClick={scrollToProducts}
              >
                View Our First Product
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Layered organic wave emerging directly into Warm Sand (#F4EFE6) */}
      <div className="hero__wave-edge" aria-hidden="true">
        <svg viewBox="0 0 1920 120" preserveAspectRatio="none">
          <path
            d="M0,48 C280,104 620,16 980,62 C1320,104 1620,24 1920,58 L1920,120 L0,120 Z"
            fill="rgba(140, 90, 60, 0.24)"
          />
          <path
            d="M0,74 C340,34 680,108 1060,64 C1380,26 1660,92 1920,70 L1920,120 L0,120 Z"
            fill="#F4EFE6"
          />
        </svg>
      </div>
    </section>
  );
}
