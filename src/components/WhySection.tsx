import React from 'react';

const WhySection = () => {
  return (
    <section className="why-section bg-plum py-20 relative overflow-hidden">
      <div className="container mx-auto">
        <div className="text-center mb-10">
          <div className="section-label text-white">Why User Stories</div>
          <h2 className="section-title text-white mt-2">
            Built by product people,<br />for product people.
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="why-item p-8 bg-white bg-opacity-10 rounded-lg">
            <div className="why-num text-6xl font-bold text-white opacity-20 mb-4">01</div>
            <div className="why-item-title text-lg font-semibold text-white mb-2">Real practitioners</div>
            <div className="why-item-text text-white opacity-75">
              Every speaker is an active product professional — no consultants talking theory, only people doing the work.
            </div>
          </div>
          <div className="why-item p-8 bg-white bg-opacity-10 rounded-lg">
            <div className="why-num text-6xl font-bold text-white opacity-20 mb-4">02</div>
            <div className="why-item-title text-lg font-semibold text-white mb-2">Intimate formats</div>
            <div className="why-item-text text-white opacity-75">
              Small meetups, focused webinars and a single-track conference designed for depth, not spectacle.
            </div>
          </div>
          <div className="why-item p-8 bg-white bg-opacity-10 rounded-lg">
            <div className="why-num text-6xl font-bold text-white opacity-20 mb-4">03</div>
            <div className="why-item-title text-lg font-semibold text-white mb-2">Free to join</div>
            <div className="why-item-text text-white opacity-75">
              Webinars and most meetups are free. We believe great knowledge should be accessible to everyone.
            </div>
          </div>
          <div className="why-item p-8 bg-white bg-opacity-10 rounded-lg">
            <div className="why-num text-6xl font-bold text-white opacity-20 mb-4">04</div>
            <div className="why-item-title text-lg font-semibold text-white mb-2">Cross-industry</div>
            <div className="why-item-text text-white opacity-75">
              Fintech, gaming, health, media — our community spans sectors so you gain perspective beyond your bubble.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhySection;