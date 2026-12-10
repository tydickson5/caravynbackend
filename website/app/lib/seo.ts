import type { Metadata } from 'next';

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || 'https://caravyn.com'
).replace(/\/+$/, '');

// Update with your exact App Store listing URL (or set NEXT_PUBLIC_APP_STORE_URL in .env)
export const APP_STORE_URL =
  'https://apps.apple.com/us/app/caravyn/id6780315992';

export const ANDROID_BETA_EMAIL = 'tydickson255@gmail.com';

export const DEFAULT_OG_IMAGE = '/icon.png';

export const SITE_NAME = 'Caravyn';
export const SITE_DESCRIPTION =
  'Share travel ideas with experiences of your own. Map interactive travel routes, pin photos and stories, and join the Caravyn beta.';

export interface PageSeoOptions {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  type?: 'website' | 'article';
  publishedTime?: string;
  image?: string;
  noIndex?: boolean;
}

export function buildPageMetadata({
  title,
  description,
  path,
  keywords,
  type = 'website',
  publishedTime,
  image = DEFAULT_OG_IMAGE,
  noIndex = false,
}: PageSeoOptions): Metadata {
  const canonicalUrl = path.startsWith('http') ? path : `${SITE_URL}${path}`;
  const ogImage = image.startsWith('http') ? image : `${SITE_URL}${image}`;

  return {
    title,
    description,
    ...(keywords ? { keywords } : {}),
    alternates: {
      canonical: canonicalUrl,
    },
    ...(noIndex
      ? {
          robots: {
            index: false,
            follow: false,
          },
        }
      : {}),
    openGraph: {
      type,
      siteName: SITE_NAME,
      title,
      description,
      url: canonicalUrl,
      ...(publishedTime ? { publishedTime } : {}),
      images: [
        {
          url: ogImage,
          alt: title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImage],
    },
  };
}

export function buildBlogPostingJsonLd({
  headline,
  description,
  slug,
  datePublished,
  image,
  authorName = 'Caravyn Team',
}: {
  headline: string;
  description: string;
  slug: string;
  datePublished: string;
  image: string;
  authorName?: string;
}) {
  const url = `${SITE_URL}/blog/${slug}`;
  const imageUrl = image.startsWith('http') ? image : `${SITE_URL}${image}`;

  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline,
    description,
    url,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': url,
    },
    image: [imageUrl],
    datePublished,
    dateModified: datePublished,
    author: {
      '@type': 'Organization',
      name: authorName,
      url: SITE_URL,
    },
    publisher: {
      '@type': 'Organization',
      name: SITE_NAME,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_URL}${DEFAULT_OG_IMAGE}`,
      },
    },
  };
}
