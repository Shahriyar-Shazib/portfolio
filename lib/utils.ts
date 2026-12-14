import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(date: string): string {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
  }).format(new Date(date));
}

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

/**
 * Prefix a root-relative public asset with the site's basePath.
 * Next only rewrites basePath for <Link> and the optimised image loader, so
 * plain <a href> and next/image with `unoptimized` need this or they 404 on
 * GitHub Pages, where the site is served from /portfolio.
 */
export function asset(path: string): string {
  return `${BASE_PATH}${path}`;
}
