import React from 'react';

export const metadata = {
  title: 'User Stories — Meetups, Webinars & Conference',
  description:
    'User Stories is a product community running meetups, webinars and an annual conference in Malta — join practitioners, speakers and builders.',
};

export default function HomePage() {
  return (
    <main className="w-full">
      {/* HERO */}
      <section className="hero">
        <div className="hero-left">
          <div className="hero-eyebrow">The Product Community</div>
          <h1 className="hero-headline">
            Where product
            <br />
            people find their
            <br />
            <em>people.</em>
          </h1>
          <p className="hero-sub">
            Meetups, webinars and an annual conference for product managers,
            designers and builders who want to grow — together.
          </p>
          <div className="hero-actions">
            <a href="/events" className="btn-primary">
              View upcoming events
            </a>
            <a href="/speakers" className="btn-ghost">
              Speak at an event
            </a>
          </div>

          <div className="hero-stats">
            <div>
              <div className="stat-num">2,400+</div>
              <div className="stat-label">Members</div>
            </div>
            <div>
              <div className="stat-num">48</div>
              <div className="stat-label">Events held</div>
            </div>
            <div>
              <div className="stat-num">120+</div>
              <div className="stat-label">Speakers</div>
            </div>
          </div>
        </div>

        <div className="hero-right">
          <div className="featured-card">
            <span className="featured-tag">Upcoming Webinar</span>
            <div className="featured-title">Balancing Chaos</div>
            <div className="featured-subtitle">
              Product Leadership When Everything Feels Urgent
            </div>
            <div className="featured-meta">
              <div className="meta-row">29 April 2026 · 19:00 CET</div>
              <div className="meta-row">Google Meet · Free to attend</div>
            </div>

            <div className="speaker-row">
              <div className="speaker-avatar">CE</div>
              <div>
                <div className="speaker-name">Connor Everitt Wakeling</div>
                <div className="speaker-role">Senior Product Leader</div>
              </div>
            </div>

            <div className="company-logos">
              <span style={{ fontSize: 11, color: 'var(--text-muted)', marginRight: 4 }}>
                From:
              </span>
              <span className="logo-pill">Lloyds</span>
              <span className="logo-pill">William Hill</span>
              <span className="logo-pill">PokerStars</span>
            </div>

            <a href="/events/balancing-chaos" className="register-btn">
              Register Free →
            </a>
          </div>
        </div>
      </section>

      {/* UPCOMING EVENTS */}
      <section className="section" style={{ background: 'var(--white)' }}>
        <div className="section-header">
          <div>
            <div className="section-label">On the calendar</div>
            <h2 className="section-title">Upcoming events</h2>
          </div>
          <a href="/events" className="see-all">
            View all events →
          </a>
        </div>

        <div className="events-grid">
          {/* cards (static placeholders) */}
          <article className="event-card">
            <div className="event-card-top card-bg-meetup">
              <span className="event-type-badge">Meetup</span>
            </div>
            <div className="event-card-body">
              <div className="event-date">15 May 2026 · Malta</div>
              <div className="event-title">Discovery in Practice</div>
              <div className="event-speaker">with Sarah Chen, Revolut</div>
              <div className="event-footer">
                <span className="event-format">In person · 60 seats</span>
                <a href="/events/discovery-in-practice" className="event-link">
                  Register →
                </a>
              </div>
            </div>
          </article>

          <article className="event-card">
            <div className="event-card-top card-bg-webinar">
              <span className="event-type-badge">Webinar</span>
            </div>
            <div className="event-card-body">
              <div className="event-date">29 Apr 2026 · Online</div>
              <div className="event-title">Balancing Chaos</div>
              <div className="event-speaker">with Connor Everitt Wakeling</div>
              <div className="event-footer">
                <span className="event-format">Online · Free</span>
                <a href="/events/balancing-chaos" className="event-link">
                  Register →
                </a>
              </div>
            </div>
          </article>

          <article className="event-card">
            <div className="event-card-top card-bg-conf">
              <span className="event-type-badge">Conference</span>
            </div>
            <div className="event-card-body">
              <div className="event-date">Oct 2026 · Malta</div>
              <div className="event-title">User Stories Conference 2026</div>
              <div className="event-speaker">20+ speakers · Full day</div>
              <div className="event-footer">
                <span className="event-format">Flagship · Early bird open</span>
                <a href="/conference/2026" className="event-link">
                  Learn more →
                </a>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* other sections... keep same pattern, no html/body or Header/Footer here */}
    </main>
  );
}