import type { Metadata, Viewport } from 'next';
import { Inter, Space_Grotesk, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-body', display: 'swap' });
const grotesk = Space_Grotesk({ subsets: ['latin'], variable: '--font-display', display: 'swap' });
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono', display: 'swap' });

export const metadata: Metadata = {
  title: 'Himanshu Yadav — Frontend Developer',
  description:
    'Frontend Developer with 4+ years of experience in React.js, Next.js and TypeScript. Team Lead at GlobalLogic. Portfolio, projects and system design.',
  keywords: ['Himanshu Yadav', 'Frontend Developer', 'React.js Developer', 'Next.js Developer', 'TypeScript', 'Portfolio'],
  openGraph: {
    title: 'Himanshu Yadav — Frontend Developer',
    description: 'React.js · Next.js · TypeScript · Redux Toolkit. Building fast, scalable web interfaces.',
    type: 'website',
  },
};

export const viewport: Viewport = {
  themeColor: '#08090c',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${grotesk.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
