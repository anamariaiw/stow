import './globals.css';
import type { Metadata, Viewport } from 'next';

export const metadata: Metadata = {
  title: 'Stowe Packing App',
  description: 'AI-ready packing list app prototype',
  manifest: '/manifest.json',
};

export const viewport: Viewport = {
  themeColor: '#455b46',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
