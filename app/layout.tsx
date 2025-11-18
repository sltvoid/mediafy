import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Mediafy - Spotify & YouTube Analytics',
  description: 'Analyze and visualize your Spotify and YouTube data with beautiful charts and insights. All processing happens in your browser.',
  keywords: ['spotify', 'youtube', 'analytics', 'visualization', 'privacy', 'data analysis'],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
