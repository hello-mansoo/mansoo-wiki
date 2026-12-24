'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { createContext, useCallback, useContext, type ComponentProps } from 'react';

/** True when the screen runs from the copy saved in this browser, because the site could not be reached. */
export const OfflineContext = createContext(false);

/** Goes to a page. Running from the saved copy, it stays in the open screen, or loads the real page once a network is back. */
export function useWikiNavigate() {
  const offline = useContext(OfflineContext);
  const router = useRouter();
  return useCallback(
    (path: string) => {
      if (!offline) router.push(path);
      else if (navigator.onLine) window.location.assign(path);
      else {
        window.history.pushState(null, '', path);
        window.scrollTo(0, 0);
      }
    },
    [offline, router],
  );
}

/** A link inside the wiki. The next page is fetched when a pointer reaches the link, not for every link on screen. */
export function WikiLink({ href, onClick, children, ...props }: Omit<ComponentProps<'a'>, 'href'> & { href: string }) {
  const offline = useContext(OfflineContext);
  const navigate = useWikiNavigate();
  const router = useRouter();
  if (offline)
    return (
      <a
        href={href}
        {...props}
        onClick={(event) => {
          onClick?.(event);
          if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
          event.preventDefault();
          navigate(href);
        }}
      >
        {children}
      </a>
    );
  const warm = () => router.prefetch(href);
  return (
    <Link href={href} prefetch={false} onPointerEnter={warm} onFocus={warm} onClick={onClick} {...props}>
      {children}
    </Link>
  );
}
