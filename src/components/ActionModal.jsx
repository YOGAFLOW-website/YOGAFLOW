import React, { useState } from 'react';

const MODAL_COPY = {
  join: {
    title: 'Try YOGA Flow for Free',
    subtitle:
      'Begin your journey toward mindful movement, breath awareness, and inner balance.',
    cta: 'Start Free Trial',
  },
  youngYogis: {
    title: 'Abhyasa for Young Yogis',
    subtitle:
      'A unique yoga program thoughtfully crafted for children between the age of 7 and 17 — building focus, posture, calm, and joyful strength.',
    cta: 'Register Interest',
  },
  online: {
    title: 'Online Courses Interest',
    subtitle:
      'We are initially targeting offline courses, and if interest is high we will bring YOGA Flow online soon.',
    cta: 'Count Me In',
  },
  notify: {
    title: 'Upcoming Courses',
    subtitle:
      'We are already designing more unique courses for Everyone. Leave your email to be notified first.',
    cta: 'Notify Me',
  },
};

export default function ActionModal({ activeModal, onClose }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!activeModal) return null;

  const content = MODAL_COPY[activeModal] || MODAL_COPY.join;

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setName('');
      setEmail('');
      onClose();
    }, 1800);
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      onClick={onClose}
    >
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-card__inner">
          <button
            type="button"
            className="modal-close"
            onClick={onClose}
            aria-label="Close modal"
          >
            ×
          </button>

          <h3 id="modal-title" className="modal-title">
            {content.title}
          </h3>
          <p className="modal-subtitle">{content.subtitle}</p>

          {submitted ? (
            <div className="modal-success">
              Thank you! We have noted your interest and will reach out soon.
            </div>
          ) : (
            <form className="modal-form" onSubmit={handleSubmit}>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="modal-input"
              />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                className="modal-input"
              />
              <button type="submit" className="plum-pill-btn modal-submit">
                {content.cta}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
