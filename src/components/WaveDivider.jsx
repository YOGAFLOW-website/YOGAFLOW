import React from 'react';

const WAVE_VARIANTS = {
  // Two-layer organic curve (back translucent tint + front solid fill)
  calm: {
    back: 'M0,56 C240,12 520,96 860,52 C1180,10 1440,86 1920,38 L1920,120 L0,120 Z',
    front:
      'M0,74 C280,106 580,22 920,62 C1260,102 1540,34 1920,70 L1920,120 L0,120 Z',
  },
  gentle: {
    back: 'M0,44 C320,98 640,8 980,56 C1320,102 1620,24 1920,62 L1920,120 L0,120 Z',
    front:
      'M0,68 C260,26 600,98 940,58 C1280,18 1600,92 1920,54 L1920,120 L0,120 Z',
  },
  sweep: {
    back: 'M0,76 C300,20 620,100 980,44 C1320,-4 1640,88 1920,40 L1920,120 L0,120 Z',
    front:
      'M0,84 C340,40 680,104 1060,56 C1380,18 1660,92 1920,64 L1920,120 L0,120 Z',
  },
};

export default function WaveDivider({
  fill,
  backFill,
  variant = 'calm',
  height = 'clamp(52px, 6.2vw, 92px)',
}) {
  const paths = WAVE_VARIANTS[variant] || WAVE_VARIANTS.calm;

  return (
    <div
      className="wave-divider"
      style={{ '--wave-h': height }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1920 120"
        preserveAspectRatio="none"
        className="wave-divider__svg"
      >
        {backFill && <path d={paths.back} fill={backFill} />}
        <path d={paths.front} fill={fill} />
      </svg>
    </div>
  );
}
