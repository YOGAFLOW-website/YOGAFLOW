import React, { useState } from 'react';

const MODAL_COPY = {
  join: {
    title: 'Join Early Access',
    subtitle:
      'Be among the first to experience YOGA Flow. Leave your details below and we will reach out once the product is live.',
    cta: 'Join Early Access',
  },
  youngYogis: {
    title: 'Abhyasa for Young Yogis',
    subtitle:
      'A unique yoga program thoughtfully crafted for children between the age of 7 and 17 — building focus, posture, calm, and joyful strength.',
    cta: 'Join Early Access',
  },
  online: {
    title: 'Join Early Access for Inayog',
    subtitle:
      'Inayog launches in January 2027. Leave your details below and we will reach out once the product is live.',
    cta: 'Join Early Access',
  },
  notify: {
    title: 'Join Early Access',
    subtitle:
      'We are already designing more unique courses for everyone. Leave your details below to be notified when we go live.',
    cta: 'Join Early Access',
  },
};

function ActionModalDialog({ activeModal, onClose }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const content = MODAL_COPY[activeModal] || MODAL_COPY.join;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;

    setSubmitting(true);
    setError('');

    try {
      const response = await fetch('/api/early-access', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
          interest: content.title,
        }),
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok || !data.ok) {
        throw new Error(data.error || 'Could not submit your registration. Please try again.');
      }

      setSubmitted(true);
      setName('');
      setEmail('');
      setPhone('');
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Could not submit your registration. Please try again.'
      );
    } finally {
      setSubmitting(false);
    }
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
            <div className="modal-success" role="status">
              Thank you! We&apos;ll reach out to you once the product is live.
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
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Your phone number"
                className="modal-input"
              />
              {error && (
                <div className="modal-error" role="alert">
                  {error}
                </div>
              )}
              <button
                type="submit"
                className="plum-pill-btn modal-submit"
                disabled={submitting}
              >
                {submitting ? 'Submitting...' : content.cta}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

export default function ActionModal({ activeModal, onClose }) {
  if (!activeModal) return null;

  return (
    <ActionModalDialog
      key={activeModal}
      activeModal={activeModal}
      onClose={onClose}
    />
  );
}
