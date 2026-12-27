import type { ReaderEvent } from '@/lib/readerEvents';

// Google Analytics 4. Off unless NEXT_PUBLIC_GA_ID is set. Page views carry the path only: no search words, no notes.
const raw = process.env.NEXT_PUBLIC_GA_ID ?? '';
export const GA_ID = /^G-[A-Z0-9]+$/.test(raw) ? raw : null;

let ready = false;

function gtag(..._args: unknown[]) {
  const w = window as typeof window & { dataLayer?: unknown[] };
  // gtag.js reads only an arguments object as a command, not an array
  // eslint-disable-next-line prefer-rest-params
  (w.dataLayer ??= []).push(arguments);
}

/** Calls queue in dataLayer and are processed even if the gtag script arrives late. */
export function pageView(path: string) {
  if (!GA_ID) return;
  if (!ready) {
    ready = true;
    const options = { send_page_view: false, allow_google_signals: false, allow_ad_personalization_signals: false };
    // Before 'js': the Google tag configures itself on 'js' and sends a page view of its own with the full address.
    // What comes in 'config' is too late for that one
    gtag('set', { page_location: window.location.origin, page_referrer: document.referrer.split(/[?#]/)[0], ...options });
    gtag('js', new Date());
    gtag('config', GA_ID, options);
  }
  const page_location = window.location.origin + path;
  gtag('set', { page_location });
  gtag('event', 'page_view', { page_location });
}

/** Counted for the page of the last page view. */
export function readerEvent(what: ReaderEvent) {
  if (GA_ID && ready) gtag('event', what);
}
