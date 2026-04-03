import React from 'react';

const Hero = () => {
  return (
    <section className="hero min-h-screen grid grid-cols-1 md:grid-cols-2 relative overflow-hidden">
      <div className="hero-left p-16 flex flex-col justify-center relative z-10">
        <div className="hero-eyebrow text-sm font-medium tracking-widest text-purple-600 mb-6">
          The Product Community
        </div>
        <h1 className="hero-headline text-6xl font-bold text-purple-800 mb-7">
          Where product<br />people find their<br /><em>people.</em>
        </h1>
        <p className="hero-sub text-lg text-gray-600 max-w-md mb-11">
          Meetups, webinars and an annual conference for product managers, designers and builders who want to grow — together.
        </p>
        <div className="hero-actions flex gap-4">
          <a href="#" className="btn-primary bg-purple-800 text-white py-3 px-6 rounded-md text-base font-medium transition duration-200 hover:bg-purple-700">
            View upcoming events
          </a>
          <a href="#" className="btn-ghost text-purple-800 text-base font-medium flex items-center gap-2">
            Speak at an event
            <span className="transition-transform duration-200">→</span>
          </a>
        </div>
        <div className="hero-stats flex gap-10 mt-14 pt-10 border-t border-gray-300">
          <div>
            <div className="stat-num text-4xl font-bold text-purple-800">2,400+</div>
            <div className="stat-label text-xs text-gray-500 uppercase mt-1">Members</div>
          </div>
          <div>
            <div className="stat-num text-4xl font-bold text-purple-800">48</div>
            <div className="stat-label text-xs text-gray-500 uppercase mt-1">Events held</div>
          </div>
          <div>
            <div className="stat-num text-4xl font-bold text-purple-800">120+</div>
            <div className="stat-label text-xs text-gray-500 uppercase mt-1">Speakers</div>
          </div>
        </div>
      </div>

      <div className="hero-right bg-gradient-to-br from-purple-100 to-green-100 flex items-center justify-center p-10 relative">
        <div className="featured-card bg-white bg-opacity-75 backdrop-blur-md border border-white rounded-lg p-9 max-w-md w-full relative z-10 shadow-lg">
          <span className="featured-tag bg-purple-800 text-white text-xs uppercase font-medium py-1 px-3 rounded-md mb-5">Upcoming Webinar</span>
          <div className="featured-title text-2xl font-bold text-purple-800 mb-2">Balancing Chaos</div>
          <div className="featured-subtitle text-sm italic text-purple-600 mb-5">Product Leadership When Everything Feels Urgent</div>
          <div className="featured-meta flex flex-col gap-2 mb-6">
            <div className="meta-row flex items-center gap-2 text-sm text-gray-600">
              <svg className="meta-icon w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                <rect x="3" y="4" width="18" height="18" rx="2" />
                <line x1="16" y1="2" x2="16" y2="6" />
                <line x1="8" y1="2" x2="8" y2="6" />
                <line x1="3" y1="10" x2="21" y2="10" />
              </svg>
              29 April 2026 · 19:00 CET
            </div>
            <div className="meta-row flex items-center gap-2 text-sm text-gray-600">
              <svg className="meta-icon w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                <path d="M15 10l4.553-2.069A1 1 0 0121 8.82v6.36a1 1 0 01-1.447.89L15 14M3 8a2 2 0 012-2h8a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2V8z" />
              </svg>
              Google Meet · Free to attend
            </div>
          </div>
          <div className="speaker-row flex items-center gap-3 py-4 border-t border-gray-300">
            <div className="speaker-avatar w-11 h-11 rounded-full bg-gradient-to-br from-purple-600 to-purple-800 flex items-center justify-center text-white text-sm font-medium">CE</div>
            <div>
              <div className="speaker-name text-sm font-medium text-purple-800">Connor Everitt Wakeling</div>
              <div className="speaker-role text-xs text-gray-500">Senior Product Leader</div>
            </div>
          </div>
          <div className="company-logos flex gap-2 mt-4 pt-4 border-t border-gray-300">
            <span className="text-xs text-gray-500 mr-1">From:</span>
            <span className="logo-pill bg-white border border-gray-300 rounded-full py-1 px-3 text-xs font-medium text-purple-600">Lloyds</span>
            <span className="logo-pill bg-white border border-gray-300 rounded-full py-1 px-3 text-xs font-medium text-purple-600">William Hill</span>
            <span className="logo-pill bg-white border border-gray-300 rounded-full py-1 px-3 text-xs font-medium text-purple-600">PokerStars</span>
          </div>
          <a href="#" className="register-btn block text-center bg-purple-800 text-white py-3 rounded-md text-base font-medium mt-5 transition duration-200 hover:bg-purple-700">
            Register Free →
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;