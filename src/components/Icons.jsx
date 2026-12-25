import React from 'react';
import yogaflowIcon from '../assets/yogaflow-icon.png';
import yogaflowWordmarkWhite from '../assets/yogaflow-wordmark-white.png';

export function VijnanaLogo({ className = '', size = 'md' }) {
  return (
    <a
      href="/"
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
      href: 'https://www.facebook.com/people/inayog/61597849257781/',
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor" className="social-icon-svg">
          <path d="M13.5 21v-7.8h2.6l.4-3h-3V8.3c0-.9.2-1.5 1.5-1.5h1.6V4.1c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1v2.1H7.6v3h2.6V21h3.3z" />
        </svg>
      ),
    },
    {
      name: 'Instagram',
      href: 'https://www.instagram.com/yogaflow_co/',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="social-icon-svg">
          <rect x="4" y="4" width="16" height="16" rx="4.5" />
          <circle cx="12" cy="12" r="3.6" />
          <circle cx="16.8" cy="7.2" r="1" fill="currentColor" stroke="none" />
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
          target="_blank"
          rel="noopener noreferrer"
          aria-label={item.name}
          className="social-circle"
        >
          {item.icon}
        </a>
      ))}
    </div>
  );
}
