import './globals.css';
import React from 'react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';

export const metadata = {
  title: 'User Stories — Meetups, Webinars & Conference',
  description:
    'User Stories is a product community running meetups, webinars and an annual conference in Malta — join practitioners, speakers and builders.',
};

type Props = {
  children: React.ReactNode;
};

export default function RootLayout({ children }: Props) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col antialiased">
        <Header />
        <main className="flex-1 w-full">
          <div className="max-w-7xl mx-auto px-6">{children}</div>
        </main>
        <Footer />
      </body>
    </html>
  );
}