import type { MetadataRoute } from 'next';
import { APP_START, appIcon } from '@/lib/appLook';
import { SITE } from '@/lib/site';

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: '/',
    name: SITE.name,
    short_name: SITE.name,
    description: SITE.description,
    lang: 'ko',
    start_url: APP_START,
    display: 'standalone',
    background_color: '#f6f8fb',
    // No `theme_color`: Chrome paints the bar at the foot of an installed app with it, one colour for light and dark phones. Without it that bar follows the phone
    icons: [
      { src: appIcon('/icons/icon-192.png'), sizes: '192x192', type: 'image/png' },
      { src: appIcon('/icons/icon-512.png'), sizes: '512x512', type: 'image/png' },
      { src: appIcon('/icons/maskable-512.png'), sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
  };
}
