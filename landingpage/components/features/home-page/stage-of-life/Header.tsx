import React from 'react';

export default function Header() {
  return (
    <div className="flex flex-col items-center text-center gap-base-xs">
      <h2 className="text-heading-h3">
        <span className="text-static-content-dark">Care for Every</span>{' '}
        <br className="md:hidden" />
        <span className="text-static-content-brand-1">Stage of Life</span>
      </h2>
      <p className="text-paragraph-p text-static-content-secondary">
        From children to seniors, we provide thoughtful,{' '}
        <br className="md:hidden" />
        person-centred care that focuses on joy,<br className="hidden md:block lg:hidden" /> connection, <br className="md:hidden lg:block" />
        and meaningful everyday moments
      </p>
    </div>
  );
}
