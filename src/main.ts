/** Vite entry point for DioRama's multi-page experience. */
import './site.css';

type SitePage =
  | 'home'
  | 'films'
  | 'photography'
  | 'studio'
  | 'services'
  | 'web-design'
  | 'about'
  | 'contact';

const sitePages = new Set<SitePage>([
  'home',
  'films',
  'photography',
  'studio',
  'services',
  'web-design',
  'about',
  'contact',
]);

const requestedPage = document.body.dataset.page as SitePage | undefined;
document.body.dataset.page = requestedPage && sitePages.has(requestedPage)
  ? requestedPage
  : 'home';

// The legacy site runtime stays isolated while its page templates are migrated incrementally.
void import('./site-runtime.js');
