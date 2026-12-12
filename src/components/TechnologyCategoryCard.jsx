import React from 'react';
import {
  BatteryCharging,
  Camera,
  Headphones,
  Laptop,
  Smartphone,
  Watch,
} from 'lucide-react';

const ICON_MAP = {
  Smartphone,
  Laptop,
  Headphones,
  BatteryCharging,
  Camera,
  Watch,
};

export function TechnologyCategoryCard({ title, description, icon }) {
  const IconComponent = ICON_MAP[icon] || Smartphone;

  return (
    <article className="tech-cat-card">
      <div className="tech-cat-card__icon" aria-hidden="true">
        <IconComponent size={22} />
      </div>
      <h3 className="tech-cat-card__title">{title}</h3>
      <p className="tech-cat-card__desc">{description}</p>
    </article>
  );
}
