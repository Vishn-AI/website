import React, { useSyncExternalStore } from 'react';

export interface RouteLocation {
  pathname: string;
  rawPathname: string;
  search: string;
  hash: string;
  key: string;
}

const HTML_ALIASES: Record<string, string> = {
  '/index.html': '/',
  '/product.html': '/product',
  '/research.html': '/research',
  '/company.html': '/company',
  '/contact.html': '/contact',
};

export function normalizePath(pathname: string): string {
  let p = pathname || '/';
  if (HTML_ALIASES[p.toLowerCase()]) p = HTML_ALIASES[p.toLowerCase()];
  if (p.length > 1 && p.endsWith('/')) p = p.slice(0, -1);
  return p;
}

function readLocation(): RouteLocation {
  const raw = window.location.pathname;
  return {
    pathname: normalizePath(raw),
    rawPathname: raw,
    search: window.location.search,
    hash: window.location.hash,
    key: `${window.location.pathname}${window.location.search}${window.location.hash}`,
  };
}

let currentSnapshot: RouteLocation | null = null;
const listeners = new Set<() => void>();

function getSnapshot(): RouteLocation {
  const loc = readLocation();
  if (!currentSnapshot || currentSnapshot.key !== loc.key) currentSnapshot = loc;
  return currentSnapshot;
}

function emit() {
  currentSnapshot = null;
  listeners.forEach((l) => l());
}

if (typeof window !== 'undefined') {
  window.addEventListener('popstate', () => {
    emit();
    const loc = readLocation();
    if (loc.hash) {
      requestAnimationFrame(() => scrollToHash(loc.hash));
    }
  });
}

export function useRoute(): RouteLocation {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    getSnapshot,
    getSnapshot,
  );
}

export function prefersReducedMotion(): boolean {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function scrollToHash(hash: string) {
  if (!hash || hash === '#') return;
  const id = decodeURIComponent(hash.slice(1));
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
}

export function navigate(to: string, options?: { replace?: boolean }) {
  const url = new URL(to, window.location.origin);
  const prevPath = window.location.pathname;
  const prevSearch = window.location.search;
  if (options?.replace) window.history.replaceState({}, '', url.pathname + url.search + url.hash);
  else window.history.pushState({}, '', url.pathname + url.search + url.hash);
  emit();
  if (url.hash) {
    requestAnimationFrame(() => {
      scrollToHash(url.hash);
      window.setTimeout(() => scrollToHash(url.hash), 250);
    });
  } else if (normalizePath(url.pathname) !== normalizePath(prevPath) || url.search !== prevSearch) {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }
}

export function isExternalHref(href: string): boolean {
  return /^(https?:|mailto:|tel:)/i.test(href);
}

interface LinkProps extends Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> {
  to: string;
  children: React.ReactNode;
  newTab?: boolean;
}

export function Link({ to, children, onClick, newTab, target, ...rest }: LinkProps) {
  const external = isExternalHref(to);
  const openInNewTab = newTab || (external && target !== '_self');
  const href = external ? to : to;

  function handleClick(e: React.MouseEvent<HTMLAnchorElement>) {
    onClick?.(e);
    if (e.defaultPrevented) return;
    if (external || openInNewTab || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    navigate(to);
  }

  return (
    <a
      href={href}
      target={openInNewTab ? '_blank' : target}
      rel={openInNewTab ? 'noopener noreferrer' : undefined}
      onClick={handleClick}
      {...rest}
    >
      {children}
    </a>
  );
}
