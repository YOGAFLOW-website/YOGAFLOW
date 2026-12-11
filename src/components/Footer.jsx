import React, { useState } from 'react';
import { VijnanaLogo, SocialIcons } from './Icons';

export default function Footer({ onOpenYoungYogis }) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
    setTimeout(() => setSubscribed(false), 4000);
  };

  return (
    <footer id="contact" className="footer">
      <div className="site-container footer__main">
        {/* Left Brand + Socials + Navigation Grid */}
        <div className="footer__left">
          <div className="footer__brand-row">
            <VijnanaLogo size="md" />
            <SocialIcons direction="horizontal" variant="footer" />
          </div>

          <nav className="footer__links" aria-label="Footer Navigation">
            <a href="#about" className="footer__link">
              About
            </a>
            <a href="#courses" className="footer__link">
              Courses
            </a>
            <a href="#contact" className="footer__link">
              Contact
            </a>
            <button
              type="button"
              className="footer__link footer__link-btn"
              onClick={onOpenYoungYogis}
            >
              Abhyasas for Young Yogis
            </button>
          </nav>
        </div>

        {/* Right Newsletter Form */}
        <div className="footer__newsletter">
          <p className="footer__newsletter-label">
            Stay upto date with Vijnana Yoga Newsletter
          </p>
          <form className="footer__form" onSubmit={handleSubmit}>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your e-mail address here..."
              aria-label="Email address for Vijnana Yoga Newsletter"
              className="footer__input"
            />
            <button type="submit" className="footer__subscribe-btn">
              Subscribe
            </button>
          </form>
          {subscribed && (
            <p className="footer__status" role="status">
              Thank you for subscribing to Vijñāna Yoga updates.
            </p>
          )}
        </div>
      </div>

      <div className="footer__copyright">Vijnana Yoga © 2022</div>
    </footer>
  );
}
