import React from 'react';
import { groq } from 'groq';
import { sanityClient } from '@/lib/sanity';
import EventCard from '@/components/EventCard';

const EVENTS_QUERY = groq`
  *[_type == "event"] | order(date asc) {
    _id,
    title,
    date,
    speaker-> {
      name,
      bio,
      photo
    },
    description
  }
`;

const EventsPage = async () => {
  const events = await sanityClient.fetch(EVENTS_QUERY);

  return (
    <div className="p-8">
      <h1 className="text-4xl font-bold mb-6">Upcoming Events</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {events.map((event) => (
          <EventCard key={event._id} event={event} />
        ))}
      </div>
    </div>
  );
};

export default EventsPage;