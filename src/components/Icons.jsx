import React from 'react';

export function VijnanaLogo({ className = '', size = 'md' }) {
  return (
    <a
      href="#home"
      className={`vijnana-logo vijnana-logo--${size} ${className}`}
      aria-label="Vijñāna Yoga Home"
    >
      <span className="vijnana-logo__top">Vijñāna</span>
      <span className="vijnana-logo__bottom">
        <svg
          className="vijnana-logo__emblem"
          viewBox="0 0 46 38"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          {/* Tree canopy branches & leaves */}
          <path
            d="M23 19C23 13 20 9 15 6.5M23 19C23 12 26 8.5 31 6.5M23 15C23 9.5 23 5 23 2.5M20 13C17 11.5 13.5 11.5 10.5 13M26 13C29 11.5 32.5 11.5 35.5 13M18 17C14.5 16.5 11.5 17.5 9.5 19.5M28 17C31.5 16.5 34.5 17.5 36.5 19.5"
            stroke="currentColor"
            strokeWidth="1.25"
            strokeLinecap="round"
          />
          {/* Tiny canopy foliage dots */}
          <circle cx="23" cy="2.2" r="1.4" fill="currentColor" />
          <circle cx="18.2" cy="4.2" r="1.3" fill="currentColor" />
          <circle cx="27.8" cy="4.2" r="1.3" fill="currentColor" />
          <circle cx="13.8" cy="6.2" r="1.4" fill="currentColor" />
          <circle cx="32.2" cy="6.2" r="1.4" fill="currentColor" />
          <circle cx="10.2" cy="9.6" r="1.3" fill="currentColor" />
          <circle cx="35.8" cy="9.6" r="1.3" fill="currentColor" />
          <circle cx="8" cy="14.2" r="1.2" fill="currentColor" />
          <circle cx="38" cy="14.2" r="1.2" fill="currentColor" />
          <circle cx="9.2" cy="19" r="1.2" fill="currentColor" />
          <circle cx="36.8" cy="19" r="1.2" fill="currentColor" />
          <circle cx="15.8" cy="10.2" r="1.2" fill="currentColor" />
          <circle cx="30.2" cy="10.2" r="1.2" fill="currentColor" />
          <circle cx="20.6" cy="8" r="1.2" fill="currentColor" />
          <circle cx="25.4" cy="8" r="1.2" fill="currentColor" />
          <circle cx="12.5" cy="14.8" r="1.1" fill="currentColor" />
          <circle cx="33.5" cy="14.8" r="1.1" fill="currentColor" />

          {/* Meditating lotus silhouette at base */}
          <circle cx="23" cy="21.5" r="2.7" fill="currentColor" />
          <path
            d="M23 24.8C20.2 24.8 18.6 26.8 17.8 29.2L15.2 31.8C14.1 32.8 14.7 34.4 16.2 34.4H29.8C31.3 34.4 31.9 32.8 30.8 31.8L28.2 29.2C27.4 26.8 25.8 24.8 23 24.8Z"
            fill="currentColor"
          />
          {/* Subtle grounded lotus base curve */}
          <path
            d="M12.5 34.8C16 36.2 30 36.2 33.5 34.8"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
        </svg>
        <span className="vijnana-logo__word">Yoga</span>
      </span>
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
