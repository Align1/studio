import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { Inter } from 'next/font/google';

export const metadata: Metadata = {
  title: 'ChronoBoard',
  description: 'A time tracking dashboard',
};

const themeInitScript = `(() => {
  try {
    const stored = localStorage.getItem('theme');
    const isDark = stored ? stored === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches;
    document.documentElement.classList.toggle('dark', isDark);
  } catch {}
})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const inter = Inter({ subsets: ['latin'], display: 'swap' });
  return (
    <html lang="en">
      <head>
        <title>ChronoBoard</title>
        <meta name="description" content="A time tracking dashboard" />
        <link rel="manifest" href="/manifest.json" />
        <link rel="apple-touch-icon" href="/icon-192x192.png" />
        <meta name="theme-color" content="#000000" />
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className={`font-body antialiased bg-background text-foreground ${inter.className}`}>
        {children}
        <Toaster />
      </body>
    </html>
  );
}
