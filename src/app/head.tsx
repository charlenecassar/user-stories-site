import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'User Stories',
  description: 'Where product people find their people. Join our community for meetups, webinars, and conferences tailored for product managers, designers, and builders.',
  keywords: 'User Stories, product community, meetups, webinars, conferences, product management',
  authors: [{ name: 'User Stories Team' }],
  viewport: 'width=device-width, initial-scale=1.0',
  openGraph: {
    title: 'User Stories',
    description: 'Where product people find their people.',
    url: 'https://yourwebsite.com',
    siteName: 'User Stories',
    images: [
      {
        url: 'https://yourwebsite.com/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'User Stories Community',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    site: '@yourtwitterhandle',
    title: 'User Stories',
    description: 'Where product people find their people.',
    image: 'https://yourwebsite.com/og-image.jpg',
  },
};