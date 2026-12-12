import React from 'react';

export function KixLogo({ variant = 'light', height = 34 }) {
  const src =
    variant === 'dark'
      ? '/assets/logo/kix-logo-dark.svg'
      : '/assets/logo/kix-logo-light.svg';

  return (
    <img
      src={src}
      alt="KIX Technology & Lifestyle"
      style={{ height: `${height}px`, width: 'auto', display: 'block' }}
    />
  );
}
