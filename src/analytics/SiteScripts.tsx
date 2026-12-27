'use client';
import { usePathname } from 'next/navigation';
import Script from 'next/script';
import { useEffect } from 'react';
import { READER_EVENT, type ReaderEvent } from '@/lib/readerEvents';
import { GA_ID, pageView, readerEvent } from './ga4';

const raw = process.env.NEXT_PUBLIC_JENNIFER_FRONT_ID ?? '';
const JENNIFER_ID = /^[0-9a-f]{8}$/.test(raw) ? raw : null;
// Jennifer's install snippet as given (only the ID is an env variable). Must run before the collector script
const JENNIFER_SETUP = `(function(j,ennifer){j['dmndata']=[];j['jenniferFront']=function(args){window.dmndata.push(args)};j['dmnaid']=ennifer;j['dmnatime']=new Date();j['dmnanocookie']=false;j['dmnajennifer']='JENNIFER_FRONT@INTG';}(window,'${JENNIFER_ID}'));`;

/** What runs beside the wiki: visit counts (GA4), performance and errors (JENNIFER Front), and the service worker. */
export function SiteScripts() {
  const pathname = usePathname();
  useEffect(() => pageView(pathname), [pathname]);
  useEffect(() => {
    const count = (event: Event) => readerEvent((event as CustomEvent<ReaderEvent>).detail);
    window.addEventListener(READER_EVENT, count);
    return () => window.removeEventListener(READER_EVENT, count);
  }, []);
  useEffect(() => {
    if (process.env.NODE_ENV !== 'production' || !('serviceWorker' in navigator)) return;
    // The version in the address makes every deployment install its own offline screen.
    navigator.serviceWorker.register(`/sw.js?v=${process.env.NEXT_PUBLIC_BUILD}`).catch(() => undefined);
  }, []);
  return (
    <>
      {GA_ID ? <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" /> : null}
      {JENNIFER_ID ? (
        <>
          <Script id="jennifer-front-setup" strategy="afterInteractive">
            {JENNIFER_SETUP}
          </Script>
          <Script id="jennifer-front" src={`https://d-collect.jennifersoft.com/${JENNIFER_ID}/demian.js`} strategy="afterInteractive" />
        </>
      ) : null}
    </>
  );
}
