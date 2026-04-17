import type { Metadata } from 'next';

const BASE_URL = process.env.NEXT_PUBLIC_APP_URL || 'https://videotoframe.com';
const SITE_NAME = 'Video to Frame';

interface SeoParams {
  title: string;
  description: string;
  path?: string;
  ogImage?: string;
  noIndex?: boolean;
}

export function generateSeo({
  title,
  description,
  path = '',
  ogImage = '/og-image.png',
  noIndex = false,
}: SeoParams): Metadata {
  const url = `${BASE_URL}${path}`;

  return {
    title,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE_NAME,
      images: [
        {
          url: `${BASE_URL}${ogImage}`,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
      locale: 'es_ES',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [`${BASE_URL}${ogImage}`],
    },
    ...(noIndex && {
      robots: {
        index: false,
        follow: false,
      },
    }),
  };
}

export function generateArticleSeo({
  title,
  description,
  path,
  publishedTime,
  modifiedTime,
  tags,
}: SeoParams & {
  publishedTime: string;
  modifiedTime?: string;
  tags?: string[];
}): Metadata {
  const base = generateSeo({ title, description, path });

  return {
    ...base,
    openGraph: {
      ...base.openGraph,
      type: 'article',
      publishedTime,
      modifiedTime,
      tags,
      authors: ['Rodri'],
    },
  };
}
