import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Mohd Asad | Full-Stack Developer & AI Enthusiast',
  description: 'Portfolio of Mohd Asad - B.Tech CSE student specializing in full-stack development, AI, and cybersecurity',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body>{children}</body>
    </html>
  );
}