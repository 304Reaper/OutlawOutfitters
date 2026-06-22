import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Truth Exposed AI',
  description: 'Analyze stories, statements, and questions for consistency, red flags, and missing context.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
