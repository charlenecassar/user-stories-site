import React from 'react';

export function Header() {
  return (
    <header className="bg-white border-b" role="banner">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          {/* lightweight SVG mark from mockup */}
          <svg width="32" height="32" viewBox="0 0 76 76" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
            <path d="M68.6752 17.311C73.7174 24.7869 75.8559 33.8467 74.689 42.7882C73.522 51.7297 69.13 59.9373 62.3381 65.8687C55.5462 71.8002 46.822 75.0471 37.8048 74.9995C28.7876 74.9519 20.0982 71.6131 13.3693 65.6103C6.64037 59.6075 2.3352 51.354 1.26272 42.4007C0.190239 33.4474 2.42428 24.4106 7.54506 16.9884C12.6658 9.56613 20.3209 4.26941 29.0717 2.09346C37.8225 -0.0824928 47.0668 1.01212 55.0674 5.17162" stroke="#594A6B" strokeWidth="2"/>
            <circle cx="62.5001" cy="10.5001" r="2" stroke="#594A6B"/>
          </svg>
          <span className="font-medium tracking-wider text-plum uppercase">User Stories</span>
        </div>

        <nav aria-label="Primary" className="hidden md:flex gap-8 text-sm text-muted">
          <a href="/events">Events</a>
          <a href="/speakers">Speakers</a>
          <a href="/community">Community</a>
        </nav>

        <a href="/join" className="inline-block bg-plum text-white px-3 py-2 rounded text-sm">Join</a>
      </div>
    </header>
  );
}