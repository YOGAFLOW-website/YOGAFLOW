import React from 'react';
import yogaflowIcon from '../assets/yogaflow-icon.png';
import yogaflowWordmarkWhite from '../assets/yogaflow-wordmark-white.png';

export function VijnanaLogo({ className = '', size = 'md' }) {
  return (
    <a
      href="#home"
      className={`vijnana-logo vijnana-logo--${size} ${className}`}
      aria-label="YOGA Flow Home"
    >
      <img
        src={yogaflowIcon}
        alt=""
        className="vijnana-logo__icon"
        aria-hidden="true"
      />
      <img
        src={yogaflowWordmarkWhite}
        alt="YOGA Flow"
        className="vijnana-logo__wordmark-img"
      />
    </a>
  );
}

export function SocialIcons({ direction = 'vertical', variant = 'about' }) {
  const socials = [
    {
      name: 'Facebook',
      href: '#facebook',
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor" className="social-icon-svg">
          <path d="M13.5 21v-7.8h2.6l.4-3h-3V8.3c0-.9.2-1.5 1.5-1.5h1.6V4.1c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1v2.1H7.6v3h2.6V21h3.3z" />
        </svg>
      ),
    },
    {
      name: 'Instagram',
      href: '#instagram',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="social-icon-svg">
          <rect x="4" y="4" width="16" height="16" rx="4.5" />
          <circle cx="12" cy="12" r="3.6" />
          <circle cx="16.8" cy="7.2" r="1" fill="currentColor" stroke="none" />
        </svg>
      ),
    },
    {
      name: 'YouTube',
      href: '#youtube',
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor" className="social-icon-svg">
          <path d="M20.4 7.8a2.4 2.4 0 0 0-1.7-1.7C17.2 5.7 12 5.7 12 5.7s-5.2 0-6.7.4A2.4 2.4 0 0 0 3.6 7.8C3.2 9.3 3.2 12 3.2 12s0 2.7.4 4.2a2.4 2.4 0 0 0 1.7 1.7c1.5.4 6.7.4 6.7.4s5.2 0 6.7-.4a2.4 2.4 0 0 0 1.7-1.7c.4-1.5.4-4.2.4-4.2s0-2.7-.4-4.2zM10.2 14.7V9.3L14.9 12l-4.7 2.7z" />
        </svg>
      ),
    },
  ];

  return (
    <div className={`social-list social-list--${direction} social-list--${variant}`}>
      {socials.map((item) => (
        <a
          key={item.name}
          href={item.href}
          aria-label={item.name}
          className="social-circle"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
          }}
        >
          {item.icon}
        </a>
      ))}
    </div>
  );
}
