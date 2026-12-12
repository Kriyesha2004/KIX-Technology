import React from 'react';
import { Handshake, Layers, ShieldCheck } from 'lucide-react';

const ICON_MAP = {
  ShieldCheck,
  Handshake,
  Layers,
};

export function ValueCard({ title, description, icon }) {
  const IconComponent = ICON_MAP[icon] || ShieldCheck;

  return (
    <article className="value-card">
      <div className="value-card__icon" aria-hidden="true">
        <IconComponent size={20} />
      </div>
      <h3 className="value-card__title">{title}</h3>
      <p className="value-card__desc">{description}</p>
    </article>
  );
}
