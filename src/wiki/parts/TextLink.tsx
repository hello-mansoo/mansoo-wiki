import { FileText, Github, Link2, Youtube } from 'lucide-react';
import type { ReactNode } from 'react';
import { WikiLink } from './WikiLink';

/** What a link leads to, told by its address. The first that fits. The words of the link say it too, so the sign is only for the eye. */
const SIGNS = [
  [/^\//, FileText],
  [/^https:\/\/(www\.)?github\.com\//, Github],
  [/^https:\/\/(youtu\.be|(www\.)?youtube\.com)\//, Youtube],
] as const;

/** A link in the text of a page: the words as they are, a thin line under them and a small sign of where it leads. */
export function TextLink({ href = '', children }: { href?: string; children?: ReactNode }) {
  const Sign = SIGNS.find(([at]) => at.test(href))?.[1] ?? Link2;
  const look = { className: 'wiki-link', children: <><Sign aria-hidden="true" />{children}</> };
  if (href.startsWith('/')) return <WikiLink href={href} {...look} />;
  return /^https?:/.test(href) ? <a href={href} target="_blank" rel="noreferrer" {...look} /> : <a href={href} {...look} />;
}
