import React from 'react';

export function Footer() {
  return (
    <footer className="bg-[#1a1220] text-white py-8">
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between text-sm">
        <div className="flex items-center gap-3">
          <span className="opacity-70 uppercase tracking-wider">User Stories</span>
        </div>
        <div className="flex gap-6 opacity-70">
          <a href="/events">Events</a>
          <a href="/speak">Speak</a>
          <a href="/contact">Contact</a>
        </div>
        <div className="opacity-50">© 2026 User Stories</div>
      </div>
    </footer>
  );
}