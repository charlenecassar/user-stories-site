import React from 'react';

interface EventCardProps {
  title: string;
  date: string;
  speaker: string;
  location: string;
  type: string;
  onRegister: () => void;
}

const EventCard: React.FC<EventCardProps> = ({ title, date, speaker, location, type, onRegister }) => {
  return (
    <div className="event-card border border-gray-200 rounded-lg overflow-hidden shadow-md transition-transform transform hover:scale-105">
      <div className={`event-card-top ${type === 'Meetup' ? 'bg-gradient-to-r from-purple-200 to-green-200' : type === 'Webinar' ? 'bg-gradient-to-r from-blue-200 to-green-200' : 'bg-gradient-to-r from-yellow-200 to-red-200'} h-40 flex items-end p-4`}>
        <span className="event-type-badge bg-white text-purple-600 rounded-full px-3 py-1 text-xs font-semibold">{type}</span>
      </div>
      <div className="event-card-body p-4">
        <div className="event-date text-gray-500 text-sm mb-2">{date} · {location}</div>
        <div className="event-title text-lg font-bold text-purple-600 mb-2">{title}</div>
        <div className="event-speaker text-gray-700 text-sm mb-4">with {speaker}</div>
        <button onClick={onRegister} className="bg-purple-600 text-white rounded-lg px-4 py-2 hover:bg-purple-700 transition">Register →</button>
      </div>
    </div>
  );
};

export default EventCard;