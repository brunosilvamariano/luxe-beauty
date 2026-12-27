import type { Metadata } from 'next';
import socialImage from '@/assets/images/shared/luxe-beauty/social-share-whatsapp.jpg';
import { site } from './site';

const shareImage = {
  url: socialImage.src,
  width: socialImage.width,
  height: socialImage.height,
  alt: 'Luxe Beauty — Seu olhar e sua beleza em cada detalhe.',
  type: 'image/jpeg',
};

export const siteMetadata: Metadata = {
  metadataBase: new URL(site.url),
  applicationName: site.name,
  publisher: site.name,
  referrer: 'strict-origin-when-cross-origin',
  formatDetection: { telephone: false, email: false, address: false },
  title: { default: site.title, template: '%s | Luxe Beauty' },
  description: site.description,
  keywords: site.keywords,
  authors: [{ name: 'Janice — Luxe Beauty' }],
  alternates: { canonical: '/' },
  category: 'Beleza e estética',
  robots: {
    index: site.indexable,
    follow: true,
    googleBot: {
      index: site.indexable,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  openGraph: {
    title: site.title,
    description: site.description,
    url: '/',
    siteName: site.name,
    locale: 'pt_BR',
    type: 'website',
    images: [shareImage],
  },
  twitter: {
    card: 'summary_large_image',
    title: site.title,
    description: site.description,
    images: [shareImage],
  },
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION || undefined,
    other: process.env.META_DOMAIN_VERIFICATION
      ? { 'facebook-domain-verification': process.env.META_DOMAIN_VERIFICATION }
      : undefined,
  },
};

export function pageMetadata(
  title: string,
  description: string,
  path: string,
  type: 'website' | 'article' = 'website',
): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      ...siteMetadata.openGraph,
      title,
      description,
      url: path,
      type,
    },
    twitter: { ...siteMetadata.twitter, title, description },
  };
}
