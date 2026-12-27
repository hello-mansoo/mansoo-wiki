import type { ComponentType } from 'react';
import { WikiHome } from './WikiHome';
import { WikiSearchPage } from './WikiSearchPage';

/**
 * The screens with an address of their own, next to topics and pages. The offline screen shows one from here when the site
 * cannot be reached, and the site map lists those a search engine should find.
 */
export const FIXED_SCREENS: Record<string, { Screen: ComponentType; findable: boolean }> = {
  '/': { Screen: WikiHome, findable: true },
  '/search': { Screen: WikiSearchPage, findable: false },
};
