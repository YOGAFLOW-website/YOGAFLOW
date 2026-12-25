import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { VijnanaLogo } from './Icons';
import yogaflowWordmarkWhite from '../assets/yogaflow-wordmark-white.png';
import Footer from './Footer';
import trail1 from '../assets/trail/trail-1.jpg';
import trail2 from '../assets/trail/trail-2.jpg';
import trail3 from '../assets/trail/trail-3.jpg';
import trail4 from '../assets/trail/trail-4.jpg';
import trail5 from '../assets/trail/trail-5.jpg';

const TRAIL_IMAGES = [
  { src: trail1, alt: 'Yoga Flow live society session in Ghaziabad' },
  { src: trail2, alt: 'Rishikesh yoga roots and mindful practice' },
  { src: trail3, alt: 'Co-founders Parth Gaur and Aditya Singh' },
  { src: trail4, alt: 'Ghaziabad community yoga sessions' },
  { src: trail5, alt: 'Recording posture dataset with Vags Club instructors' },
];

const CONTACT_EMAIL = 'gaurparth32@gmail.com';
const INSTAGRAM_URL = 'https://www.instagram.com/yogaflow_co/';
const WHATSAPP_NUMBER = '919876543210';

function buildWhatsAppUrl(message) {
  const text = encodeURIComponent(
    message ||
      "Hi YOGA Flow team! I'd love to connect about YOGA Flow and Inayog."
  );
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
}

const DOUBT_TOPICS = [
  'Inayog (8-Week Course)',
  'AI Posture Correction',
  'Vags Club & Dataset',
  'Society Sessions',
  'General Doubt',
];

export default function ContactPage({
  onNavigateHomeSection,
  onNavigateAbout,
  onJoinClick,
  onOpenYoungYogis,
}) {
  const trailWrapRef = useRef(null);
  const trailItemRefs = useRef([]);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [topic, setTopic] = useState(DOUBT_TOPICS[0]);
  const [doubt, setDoubt] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [lastSubmittedMessage, setLastSubmittedMessage] = useState('');

  // Replicate Gopala Media contact page GSAP cursor-trail hover animation
  useEffect(() => {
    const trailWrap = trailWrapRef.current;
    const items = trailItemRefs.current.filter(Boolean);
    if (!trailWrap || !items.length) return undefined;

    if (window.innerWidth <= 768 || 'ontouchstart' in window) {
      return undefined;
    }

    let currentIndex = 0;
    let lastX = 0;
    let lastY = 0;
    const threshold = 65;

    const handleMouseMove = (e) => {
      const dist = Math.hypot(e.clientX - lastX, e.clientY - lastY);
      if (dist <= threshold) return;

      lastX = e.clientX;
      lastY = e.clientY;

      const item = items[currentIndex];
      currentIndex = (currentIndex + 1) % items.length;

      const rect = trailWrap.getBoundingClientRect();
      if (
        e.clientY < rect.top ||
        e.clientY > rect.bottom ||
        e.clientX < rect.left ||
        e.clientX > rect.right
      ) {
        return;
      }

      const x = e.clientX - rect.left - 110;
      const y = e.clientY - rect.top - 140;

      gsap.killTweensOf(item);
      gsap
        .timeline()
        .set(item, {
          left: x,
          top: y,
          rotation: gsap.utils.random(-10, 10),
          scale: 0.75,
          opacity: 0,
          zIndex: Math.floor(Date.now() % 100),
        })
        .to(item, {
          opacity: 0.9,
          scale: 1,
          duration: 0.35,
          ease: 'power2.out',
        })
        .to(item, {
          opacity: 0,
          scale: 1.05,
          duration: 0.55,
          delay: 0.15,
          ease: 'power2.in',
        });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      items.forEach((item) => gsap.killTweensOf(item));
    };
  }, []);

  const composedMessage = doubt.trim()
    ? `Hi YOGA Flow team!${name.trim() ? ` I'm ${name.trim()}.` : ''} Topic: ${topic}.${phone.trim() ? ` Phone: ${phone.trim()}.` : ''}${email.trim() ? ` Email: ${email.trim()}.` : ''} My doubt: ${doubt.trim()}`
    : undefined;

  const handleSubmitDoubt = async (e) => {
    e.preventDefault();
    if (submitting) return;
    if (!name.trim() || !email.trim() || !phone.trim() || !doubt.trim()) return;

    setSubmitting(true);
    setError('');

    const whatsappText = composedMessage;

    try {
      const response = await fetch('/api/doubt', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          topic,
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
          doubt: doubt.trim(),
        }),
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok || !data.ok) {
        throw new Error(data.error || 'Could not send your doubt right now. Please try again.');
      }

      setLastSubmittedMessage(whatsappText || '');
      setSubmitted(true);
      setName('');
      setEmail('');
      setPhone('');
      setDoubt('');
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Could not send your doubt right now. Please try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="contact-page-shell">
      {/* Top Navigation */}
      <div className="contact-topbar">
        <header className="hero__nav site-container contact-topbar__nav">
          <div
            onClick={(e) => {
              e.preventDefault();
              onNavigateHomeSection('home');
            }}
          >
            <VijnanaLogo size="md" />
          </div>

          <nav className="hero__links" aria-label="Primary Navigation">
            <a
              href="/"
              className="hero__link contact-topbar__link"
              onClick={(e) => {
                e.preventDefault();
                onNavigateHomeSection('home');
              }}
            >
              Home
            </a>
            <a
              href="/about"
              className="hero__link contact-topbar__link"
              onClick={(e) => {
                e.preventDefault();
                onNavigateAbout();
              }}
            >
              About Us
            </a>
            <a
              href="/contact"
              className="hero__link contact-topbar__link is-active"
              onClick={(e) => e.preventDefault()}
            >
              Contact
            </a>
            <a
              href="#courses"
              className="hero__link contact-topbar__link"
              onClick={(e) => {
                e.preventDefault();
                onNavigateHomeSection('courses');
              }}
            >
              Our Products
            </a>
          </nav>

          <button
            type="button"
            className="hero__join-btn contact-topbar__join"
            onClick={onJoinClick}
          >
            Join Early Access
          </button>
        </header>
      </div>

      {/* GOPALA-STYLE CONTACT CONTAINER WITH CURSOR IMAGE TRAIL */}
      <main>
        <section className="contact_wrap">
          {/* Image Trail (Absolute behind content) */}
          <div ref={trailWrapRef} className="trail-wrap" aria-hidden="true">
            <div className="trail-list">
              {TRAIL_IMAGES.map((img, idx) => (
                <div
                  key={img.alt}
                  ref={(el) => {
                    trailItemRefs.current[idx] = el;
                  }}
                  className="trail-item"
                  data-trail="item"
                >
                  <img
                    src={img.src}
                    loading="lazy"
                    decoding="async"
                    alt={img.alt}
                    className="trail-item__img"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Foreground Centered Content */}
          <div className="contact_contain site-container">
            <div className="contact_layout">
              <div className="contact_phones_wrap">
                <span className="contact_eyebrow">
                  Direct Team Access · Parth Gaur &amp; Aditya Singh
                </span>
                <p className="contact_team_note">
                  Authentic Rishikesh yoga &amp; Inayog AI posture guidance · Partnered
                  with Vags Club
                </p>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="contact_phone_link"
                >
                  {CONTACT_EMAIL}
                </a>
              </div>

              <h1 className="contact_heading">
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  aria-label="YOGA Flow"
                  className="contact_heading_link"
                >
                  <img
                    src={yogaflowWordmarkWhite}
                    alt="YOGA Flow"
                    className="contact_brand_wordmark"
                  />
                </a>
              </h1>

              {/* Social networks */}
              <div className="contact_social">
                <span className="contact_eyebrow">Social networks</span>
                <div className="contact_socials">
                  <a
                    aria-label="Instagram @Yogaflow_co"
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social_icon_link"
                  >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
                      <rect x="4" y="4" width="16" height="16" rx="4.5" />
                      <circle cx="12" cy="12" r="3.6" />
                      <circle cx="16.8" cy="7.2" r="1" fill="currentColor" stroke="none" />
                    </svg>
                    <span>@Yogaflow_co</span>
                  </a>
                </div>
              </div>

              {/* Primary WhatsApp Redirection CTA */}
              <div className="contact_whatsapp_wrap">
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="whatsapp_btn"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.8 14.07c-.24.68-1.42 1.3-1.97 1.38-.52.08-1.18.11-1.9-.12-.44-.14-1-.33-1.72-.64-3.03-1.31-5.01-4.37-5.16-4.57-.15-.2-1.23-1.64-1.23-3.13 0-1.49.78-2.22 1.06-2.52.28-.3.61-.38.81-.38h.58c.19 0 .44-.07.69.53.24.6.84 2.05.91 2.2.08.15.13.33.03.53-.1.2-.15.33-.3.5-.15.18-.32.4-.45.54-.15.15-.31.32-.13.62.18.3.78 1.29 1.68 2.09 1.15 1.03 2.13 1.35 2.43 1.5.3.15.48.13.65-.08.18-.2.75-.88.95-1.18.2-.3.4-.25.68-.15.28.1 1.76.83 2.06.98.3.15.5.23.58.35.07.13.07.73-.17 1.41z" />
                  </svg>
                  <span>Chat on WhatsApp</span>
                </a>
              </div>

              <p className="contact_trail_hint">
                Move your cursor across the canvas to explore moments from our journey
              </p>
            </div>
          </div>
        </section>

        {/* Dedicated Doubts Section (from UI Design Brief) */}
        <section className="doubts_section" aria-labelledby="doubts-title">
          <div className="site-container doubts_box">
            <span className="contact_eyebrow">Doubts Section</span>
            <h2 id="doubts-title" className="doubts_title">
              Ask the{' '}
              <img
                src={yogaflowWordmarkWhite}
                alt="YOGA Flow"
                className="doubts_brand_wordmark"
              />{' '}
              Team Directly
            </h2>
            <p className="doubts_subtitle">
              Have a question about Inayog (launching January 2027), AI posture
              correction, or partnering with Vags Club? Ask below for personal support
              from our actual team.
            </p>

            {submitted ? (
              <div className="doubts_success" role="status">
                <p>
                  <strong>Thank you!</strong> Your doubt under <em>{topic}</em> has
                  been emailed to the YOGA Flow team. We&apos;ll reach out to you soon!
                </p>
                <div className="doubts_actions">
                  <a
                    href={buildWhatsAppUrl(lastSubmittedMessage || undefined)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="whatsapp_btn"
                  >
                    Send Doubt on WhatsApp →
                  </a>
                  <button
                    type="button"
                    className="doubts_reset_btn"
                    onClick={() => {
                      setSubmitted(false);
                      setError('');
                    }}
                  >
                    Ask Another Question
                  </button>
                </div>
              </div>
            ) : (
              <form className="doubts_form" onSubmit={handleSubmitDoubt}>
                <div className="doubts_topics" role="group" aria-label="Doubt Topic">
                  {DOUBT_TOPICS.map((item) => (
                    <button
                      key={item}
                      type="button"
                      className={`doubts_topic ${topic === item ? 'is-active' : ''}`}
                      onClick={() => setTopic(item)}
                    >
                      {item}
                    </button>
                  ))}
                </div>

                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="doubts_input"
                />

                <div className="doubts_row">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Your email address"
                    className="doubts_input"
                  />
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Your phone number"
                    className="doubts_input"
                  />
                </div>

                <textarea
                  required
                  rows={4}
                  value={doubt}
                  onChange={(e) => setDoubt(e.target.value)}
                  placeholder="Write your doubt or question here..."
                  className="doubts_textarea"
                />

                {error && (
                  <div className="modal-error" role="alert">
                    {error}
                  </div>
                )}

                <div className="doubts_actions">
                  <button
                    type="submit"
                    className="plum-pill-btn"
                    disabled={submitting}
                  >
                    {submitting ? 'Sending...' : 'Send Doubt to Team'}
                  </button>
                  <a
                    href={buildWhatsAppUrl(composedMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="doubts_wa_link"
                  >
                    Or send directly on WhatsApp ↗
                  </a>
                </div>
              </form>
            )}
          </div>
        </section>
      </main>

      <Footer
        onOpenYoungYogis={onOpenYoungYogis}
        onNavigateAbout={onNavigateAbout}
        onNavigateContact={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        onNavigateHomeSection={onNavigateHomeSection}
      />
    </div>
  );
}
