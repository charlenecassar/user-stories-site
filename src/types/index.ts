// This file defines TypeScript types and interfaces used throughout the application.

export interface Event {
  _id: string;
  title: string;
  slug: {
    current: string;
  };
  date: string;
  description: string;
  speaker: Speaker[];
  format: string;
  location?: string;
  image?: {
    asset: {
      url: string;
    };
  };
}

export interface Speaker {
  _id: string;
  name: string;
  bio: string;
  photo?: {
    asset: {
      url: string;
    };
  };
}

export interface SiteConfig {
  title: string;
  description: string;
  socialMedia: {
    twitter?: string;
    facebook?: string;
    instagram?: string;
  };
}