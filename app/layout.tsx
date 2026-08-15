import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Country Comparison Tool',
  description: 'Compare countries side-by-side with data from countries.dev',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
