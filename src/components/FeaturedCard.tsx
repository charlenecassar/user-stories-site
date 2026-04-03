import React from 'react';

interface FeaturedCardProps {
  tag: string;
  title: string;
  subtitle: string;
  date: string;
  time: string;
  speaker: {
    name: string;
    role: string;
    avatar: string;
  };
  companies: string[];
  registerLink: string;
}

const FeaturedCard: React.FC<FeaturedCardProps> = ({
  tag,
  title,
  subtitle,
  date,
  time,
  speaker,
  companies,
  registerLink,
}) => {
  return (
    <div className="bg-white bg-opacity-75 backdrop-blur-md border border-white rounded-lg p-6 shadow-lg">
      <span className="bg-plum text-white text-xs uppercase font-semibold px-3 py-1 rounded-full">{tag}</span>
      <h3 className="text-plum font-bold text-xl mt-2">{title}</h3>
      <p className="text-plum-mid italic text-sm mt-1">{subtitle}</p>
      <div className="flex flex-col mt-4">
        <div className="text-gray-600 text-xs">{`${date} · ${time}`}</div>
        <div className="flex items-center mt-2">
          <div className="w-10 h-10 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center text-white font-semibold">
            {speaker.avatar}
          </div>
          <div className="ml-2">
            <div className="text-plum font-semibold">{speaker.name}</div>
            <div className="text-gray-500 text-xs">{speaker.role}</div>
          </div>
        </div>
      </div>
      <div className="flex flex-wrap mt-4">
        {companies.map((company, index) => (
          <span key={index} className="bg-white bg-opacity-80 border border-gray-300 rounded-full px-3 py-1 text-xs text-plum-mid mr-2 mb-2">
            {company}
          </span>
        ))}
      </div>
      <a href={registerLink} className="block text-center bg-plum text-white rounded-md py-2 mt-4 hover:bg-purple-700 transition">
        Register Free →
      </a>
    </div>
  );
};

export default FeaturedCard;