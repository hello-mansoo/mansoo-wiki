import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { SITE, siteUrl } from '@/lib/site';
import '@/styles/tokens.css';
import '@/styles/base.css';
import '@/styles/ui.css';
// One file per layer. A later one may override an earlier one, so keep the order.
import '@/styles/wiki/parts.css';
import '@/styles/wiki/blocks.css';
import '@/styles/wiki/figure.css';
import '@/styles/wiki/shell.css';
import '@/styles/wiki/screens.css';
import '@/styles/site.css';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: SITE.name, template: `%s · ${SITE.name}` },
  description: SITE.description,
  applicationName: SITE.name,
  openGraph: { type: 'website', siteName: SITE.name, locale: 'ko_KR', images: [{ url: '/og.png', width: 1200, height: 630, alt: `${SITE.name}, 책 읽는 알파카` }] },
  twitter: { card: 'summary_large_image' },
  appleWebApp: { capable: true, title: SITE.name, statusBarStyle: 'default' },
  formatDetection: { telephone: false, date: false, address: false, email: false },
};
export const viewport: Viewport = { width: 'device-width', initialScale: 1, maximumScale: 1, userScalable: false, viewportFit: 'cover', themeColor: '#ffffff', colorScheme: 'light' };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ko" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
