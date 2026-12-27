export const SITE = {
  name: 'Mansoo Wiki',
  description: '컴퓨터 과학부터 경제까지, 한 칸씩 따라가며 이해하는 위키예요. 그림을 한 단계씩 넘기고, 이해한 것과 메모는 내 브라우저에만 남겨요.',
  descriptionEn: 'From computer science to the economy, one step at a time. Move through each figure by hand, and keep what you understood and your notes in your own browser.',
};

/** The card a shared link shows. */
export const SHARE = {
  type: 'website' as const,
  siteName: SITE.name,
  images: { url: '/og.png', width: 1200, height: 630, alt: `${SITE.name}, 책 읽는 알파카 · an alpaca reading a book` },
};

/** The address people open. Vercel gives its own when none is set. */
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : 'http://localhost:3000')
).replace(/\/+$/, '');
