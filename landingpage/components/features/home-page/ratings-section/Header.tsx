import React from 'react';

export default function Header() {
  return (
    <div className="flex flex-col items-center text-center gap-base-xs">
      <h2 className="text-heading-h3 text-static-content-dark">
        What our <span className="text-static-content-brand-1">Clients Are Saying</span>
      </h2>
      <p className="text-paragraph-p text-static-content-secondary max-w-2xl lg:max-w-none">
        Discover how our personalized support is making a positive difference in our community
      </p>
    </div>
  );
}
