// src/components/RouteSeo.jsx
// Sets the page title, description, link preview and canonical URL for every page,
// using src/data/seo.js. Put <RouteSeo /> once inside your <Router> in App.jsx.

import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { PAGE_SEO, DEFAULT_SEO, SITE_URL, SITE_NAME, DEFAULT_IMAGE } from '../data/seo';

// Find or create a <meta> / <link> tag in <head>
const setTag = (selector, create, attr, value) => {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = create();
    document.head.appendChild(el);
  }
  el.setAttribute(attr, value);
};

const meta = (key, value, by = 'name') =>
  setTag(`meta[${by}="${key}"]`, () => {
    const m = document.createElement('meta');
    m.setAttribute(by, key);
    return m;
  }, 'content', value);

const RouteSeo = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const path = pathname.length > 1 ? pathname.replace(/\/+$/, '') : '/';
    // Pages not listed in seo.js use the homepage title and description
    const seo = PAGE_SEO[path] || DEFAULT_SEO;
    const url = `${SITE_URL}${path === '/' ? '/' : path}`;
    const image = `${SITE_URL}${DEFAULT_IMAGE}`;

    document.title = seo.title;
    meta('description', seo.description || DEFAULT_SEO.description);
    meta('robots', seo.noindex ? 'noindex, nofollow' : 'index, follow');

    // Link previews (WhatsApp, Facebook, LinkedIn, X)
    meta('og:site_name', SITE_NAME, 'property');
    meta('og:type', 'website', 'property');
    meta('og:title', seo.title, 'property');
    meta('og:description', seo.description || DEFAULT_SEO.description, 'property');
    meta('og:url', url, 'property');
    meta('og:image', image, 'property');
    meta('twitter:card', 'summary_large_image');

    // One official address per page, so Google doesn't count duplicates
    setTag('link[rel="canonical"]', () => {
      const l = document.createElement('link');
      l.setAttribute('rel', 'canonical');
      return l;
    }, 'href', url);
  }, [pathname]);

  return null;
};

export default RouteSeo;
