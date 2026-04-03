import React from 'react';

const CTA: React.FC = () => {
  return (
    <div className="bg-cream py-20 text-center">
      <h2 className="text-3xl font-bold text-plum mb-4">Ready to join us?</h2>
      <p className="text-lg text-text-mid mb-8">
        Your next favorite event is already scheduled. Find the format that fits — meetup, webinar, or conference.
      </p>
      <a href="#" className="bg-plum text-white py-3 px-6 rounded-lg text-lg font-semibold transition duration-200 hover:bg-plum-light">
        Browse all events →
      </a>
    </div>
  );
};

export default CTA;