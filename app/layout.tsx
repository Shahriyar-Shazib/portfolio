import type { Metadata } from 'next';
import { Syne, Sora } from 'next/font/google';
import './globals.css';
import { socials } from '@/lib/data';

/**
 * Canonical public address of the site. Used for metadataBase, OpenGraph and
 * JSON-LD, which all need an absolute URL. Keep the trailing path: the site is
 * served from a basePath on GitHub Pages, not from the domain root.
 */
const SITE_URL = 'https://shahriyar-shazib.github.io/portfolio';

// Self-hosted and subset at build time by next/font, so no runtime request to
// Google and no flash of fallback type.
const syne = Syne({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  variable: '--font-syne',
  display: 'swap',
});

const sora = Sora({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-sora',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(`${SITE_URL}/`),
  title: {
    default: 'Shahriyar Shazib — Laravel & React Specialist',
    template: '%s | Shahriyar Shazib',
  },
  description:
    'Full Stack Developer specializing in Laravel and React. 4+ years building production-grade web applications, REST APIs, and enterprise systems.',
  keywords: [
    'Shahriyar Shazib',
    'Full Stack Developer',
    'Laravel Developer',
    'React Developer',
    'PHP Developer',
    'Software Engineer',
    'Bangladesh',
    'Web Developer',
    'REST API',
    'MySQL',
  ],
  authors: [{ name: 'Shahriyar Shazib' }],
  creator: 'Shahriyar Shazib',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: `${SITE_URL}/`,
    title: 'Shahriyar Shazib — Laravel & React Specialist',
    description:
      'Full Stack Developer specializing in Laravel and React. 4+ years building production-grade web applications.',
    siteName: 'Shahriyar Shazib Portfolio',
    // Absolute: a root-relative path would resolve above the basePath and 404.
    images: [
      {
        url: `${SITE_URL}/og.png`,
        width: 1200,
        height: 630,
        alt: 'Shahriyar Shazib \u2014 Web Application Developer',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Shahriyar Shazib — Laravel & React Specialist',
    description:
      'Full Stack Developer specializing in Laravel and React. 4+ years building production-grade web applications.',
    images: [`${SITE_URL}/og.png`],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark scroll-smooth" suppressHydrationWarning>
      <head>
        {/*
          Runs before first paint. The site is a static export, so without this
          every visitor would get a flash of dark before React hydrates and
          applies their saved choice. Falls back to the OS setting, and is
          wrapped in try/catch because localStorage throws in some privacy modes.
        */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(function(){try{var t=localStorage.getItem('theme');" +
              "if(t!=='light'&&t!=='dark'){t=window.matchMedia('(prefers-color-scheme: light)').matches?'light':'dark';}" +
              "var e=document.documentElement;e.setAttribute('data-theme',t);" +
              "e.classList.toggle('dark',t==='dark');}catch(e){}})();",
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Person',
              name: 'Shahriyar Shazib',
              url: `${SITE_URL}/`,
              jobTitle: 'Web Application Developer',
              worksFor: { '@type': 'Organization', name: 'Analyzen Bangladesh Ltd' },
              knowsAbout: ['Laravel', 'PHP', 'React', 'JavaScript', 'MySQL'],
              sameAs: socials.map((s) => s.href),
              alumniOf: [
                {
                  '@type': 'CollegeOrUniversity',
                  name: 'American International University-Bangladesh',
                },
              ],
              workLocation: {
                '@type': 'Place',
                address: {
                  '@type': 'PostalAddress',
                  addressLocality: 'Dhaka',
                  addressCountry: 'BD',
                },
              },
            }),
          }}
        />
      </head>
      <body
        className={`${syne.variable} ${sora.variable} font-sans antialiased bg-background text-foreground`}
      >
        {children}
      </body>
    </html>
  );
}
