import React from 'react';

const formats = [
  {
    title: 'Meetups',
    description: 'Intimate in-person evenings with a featured speaker, open discussion and time to connect with the people in the room.',
    details: [
      'Usually 40–80 people',
      'Monthly in Malta',
      'Free to attend',
    ],
    icon: '🤝',
  },
  {
    title: 'Webinars',
    description: 'Live online sessions where practitioners share hard-won lessons. Watch live, ask questions, or catch the recording.',
    details: [
      'Open to anyone, anywhere',
      'Bi-monthly schedule',
      'Always free',
    ],
    icon: '💻',
  },
  {
    title: 'Conference',
    description: 'Our flagship annual event. A full day of talks, workshops and hallway conversations with 200+ product professionals.',
    details: [
      '200+ attendees',
      'Annual · Malta',
      'Tickets from €149',
    ],
    icon: '🎤',
  },
];

const FormatsGrid = () => {
  return (
    <section className="formats-section py-20 bg-pearl">
      <div className="container mx-auto">
        <h2 className="section-title text-4xl font-bold text-plum mb-10">Three formats,<br />one community</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {formats.map((format, index) => (
            <div key={index} className="format-card border border-gray-300 rounded-lg p-6 bg-white relative overflow-hidden">
              <div className="format-icon text-4xl mb-4">{format.icon}</div>
              <h3 className="format-title text-2xl font-semibold text-plum mb-2">{format.title}</h3>
              <p className="format-desc text-gray-700 mb-4">{format.description}</p>
              <ul className="format-details list-disc list-inside text-gray-600">
                {format.details.map((detail, idx) => (
                  <li key={idx}>{detail}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FormatsGrid;