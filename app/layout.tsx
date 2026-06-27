import React from 'react';
import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Football Tactical Insights',
  description: 'Interactive Football Pitch, Transfer Ledger, and Match Story Timeline Tracker.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full bg-slate-950 text-white">
      <body className="h-full font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
