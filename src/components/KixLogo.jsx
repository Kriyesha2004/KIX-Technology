import React from 'react';

export function KixLogo({ variant = 'light', height = 34 }) {
  const base = import.meta.env.BASE_URL || '/';
  const src =
    variant === 'dark'
      ? `${base}assets/logo/kix-logo-dark.svg`
      : `${base}assets/logo/kix-logo-light.svg`;

  return (
    <img
      src={src}
      alt="KIX Technology & Lifestyle"
      style={{ height: `${height}px`, width: 'auto', display: 'block' }}
    />
  );
}
