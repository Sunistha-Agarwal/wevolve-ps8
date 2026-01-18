import './globals.css'

import { Inter } from 'next/font/google';
import { Toaster } from './components/ui/toaster';
import type { Metadata } from 'next';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'AI Job Description Generator',
  description: 'Create professional, ATS-friendly job descriptions in minutes',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-blue-800 `}>
        {children}
        <Toaster />
      </body>
    </html>
  );
}