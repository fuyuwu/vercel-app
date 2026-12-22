import type { Metadata } from 'next';
import { Kiwi_Maru, Playfair_Display } from 'next/font/google';
import './globals.css';
import StyledComponentsRegistry from './registry';
import ReduxProvider from './redux-provider';
import { INTRO_SEEN_KEY } from '@/core/introSession';

const kiwiMaru = Kiwi_Maru({
  weight: '400',
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-kiwi-maru',
});

const playfairDisplay = Playfair_Display({
  weight: '700',
  style: ['normal', 'italic'],
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-playfair',
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://fuyuapp.vercel.app';
const SITE_TITLE = "FuFu's Portfolio";
const SITE_DESCRIPTION = 'FuFu Wu - Frontend Engineer 個人作品集與部落格，Next.js / Vue 3 專案展示。';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  icons: { icon: '/fu.ico' },
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: '/',
    siteName: SITE_TITLE,
    images: [{ url: '/avatar.jpg', width: 480, height: 640, alt: 'FuFu Wu' }],
    locale: 'zh_TW',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: ['/avatar.jpg'],
  },
};

// Runs before first paint, so neither the theme nor an already-seen intro flashes.
const INIT_SCRIPT = `
  (function () {
    try {
      var stored = localStorage.getItem('theme');
      var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      if (stored === 'dark' || (!stored && prefersDark)) {
        document.documentElement.setAttribute('data-theme', 'dark');
      }
    } catch (e) {}
    try {
      if (sessionStorage.getItem('${INTRO_SEEN_KEY}') === '1') {
        document.documentElement.setAttribute('data-intro-seen', '');
      }
    } catch (e) {}
  })();
`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-TW" className={`${kiwiMaru.variable} ${playfairDisplay.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: INIT_SCRIPT }} />
      </head>
      <body>
        <StyledComponentsRegistry>
          <ReduxProvider>
            {children}
          </ReduxProvider>
        </StyledComponentsRegistry>
      </body>
    </html>
  );
}
