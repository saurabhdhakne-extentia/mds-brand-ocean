import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
// Brand: the one CSS import a new brand site changes (see src/brand.config.ts).
import '@saurabhdhakne-extentia/tokens/css/ocean.css';
import '@saurabhdhakne-extentia/ui/styles.css';
import './globals.css';
import { brand } from '@/brand.config';
import { themeInitScript } from '@/theme';

// The tokens name the font family "Inter"; this loads it so it renders without a local install.
const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export const metadata: Metadata = {
  title: brand.siteName,
  description: brand.description,
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    // data-theme is set by themeInitScript before paint, so React must not fight it.
    <html lang="en" data-brand={brand.name} className={inter.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
