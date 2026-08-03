import React from 'react';

export default function Header() {
  return (
    <div className="flex flex-col items-center text-center gap-base-xs">
      <h2 className="text-heading-h3">
        <span className="text-static-content-dark">Questions to</span>{' '}
        <span className="text-static-content-brand-1">Contact</span>
      </h2>
      <p className="text-paragraph-p text-static-content-secondary">
        We&#39;re a community of people who believe that<br className="md:hidden" /> everyone deserves to enjoy life, every single day.
      </p>
    </div>
  );
}
