/**
 * SEO Metadata Generation Utilities
 * Provides functions for generating meta tags, Open Graph, and Twitter Card data
 * 
 * @module lib/seo/metadata
 */

import type { Metadata } from 'next';
import { siteConfig } from '@/config/site';
import { type Locale, localeConfig, locales } from '@/lib/i18n/config';
import type { Tool, ToolContent } from '@/types/tool';
import { getBasePath } from '@/lib/utils/path';

/**
 * Primary indexable locales included in sitemap and hreflang
 */
export const SITEMAP_LOCALES = ['en', 'ne'] as const;
export type SitemapLocale = (typeof SITEMAP_LOCALES)[number];

/**
 * Base metadata configuration
 */
export interface BaseMetadataOptions {
  locale: Locale;
  path?: string;
}

/**
 * Page-specific metadata options
 */
export interface PageMetadataOptions extends BaseMetadataOptions {
  title: string;
  description: string;
  keywords?: string[];
  image?: string;
  noIndex?: boolean;
  englishOnly?: boolean;
  canonicalOverride?: string;
}

/**
 * Tool page metadata options
 */
export interface ToolMetadataOptions extends BaseMetadataOptions {
  tool: Tool;
  content: ToolContent;
}

function normalizePath(path: string = ''): string {
  const trimmed = path.trim().replace(/\/+$/, '');
  if (!trimmed || trimmed === '/') {
    return '';
  }
  return trimmed.startsWith('/') ? trimmed : `/${trimmed}`;
}

/**
 * Generate the root homepage canonical URL (with trailing slash: https://icreatepdf.com/)
 */
export function getRootCanonicalUrl(): string {
  const basePath = getBasePath().replace(/\/$/, '');
  return `${siteConfig.url}${basePath}/`;
}

/**
 * Generate the canonical URL for a localized page (NO trailing slash)
 */
export function getCanonicalUrl(locale: Locale, path: string = ''): string {
  const cleanPath = normalizePath(path);
  const basePath = getBasePath().replace(/\/$/, '');
  return `${siteConfig.url}${basePath}/${locale}${cleanPath}`;
}

/**
 * Generate alternate language URLs for hreflang tags.
 * Emits reciprocal en + ne links (plus self-reference if on another locale)
 * and x-default (pointing to / for homepage, /en{path} for subpages).
 */
export function getAlternateUrls(
  path: string = '',
  currentLocale?: Locale,
  options?: { englishOnly?: boolean }
): Record<string, string> {
  const cleanPath = normalizePath(path);
  const alternates: Record<string, string> = {};
  const basePath = getBasePath().replace(/\/$/, '');

  if (options?.englishOnly) {
    const enUrl = `${siteConfig.url}${basePath}/en${cleanPath}`;
    alternates['en'] = enUrl;
    alternates['x-default'] = enUrl;
    return alternates;
  }

  for (const locale of SITEMAP_LOCALES) {
    alternates[locale] = `${siteConfig.url}${basePath}/${locale}${cleanPath}`;
  }

  if (currentLocale && !(SITEMAP_LOCALES as readonly string[]).includes(currentLocale)) {
    alternates[currentLocale] = `${siteConfig.url}${basePath}/${currentLocale}${cleanPath}`;
  }

  // Homepage x-default points to root https://icreatepdf.com/
  // Subpage x-default points to English https://icreatepdf.com/en{cleanPath}
  alternates['x-default'] = cleanPath === ''
    ? `${siteConfig.url}${basePath}/`
    : `${siteConfig.url}${basePath}/en${cleanPath}`;

  return alternates;
}

/**
 * Generate base metadata for any page
 */
export function generateBaseMetadata(options: PageMetadataOptions): Metadata {
  const {
    locale,
    path = '',
    title,
    description,
    keywords = [],
    image,
    noIndex = false,
    englishOnly = false,
    canonicalOverride,
  } = options;

  const fullTitle = title.includes(siteConfig.name)
    ? title
    : `${title} | ${siteConfig.name}`;

  const canonicalUrl = canonicalOverride || getCanonicalUrl(locale, path);
  const ogImage = image || siteConfig.ogImage;
  const ogLocale = getOpenGraphLocale(locale);

  // Preserve full meta descriptions up to 170 chars
  const optimizedDescription = description.length > 170
    ? description.substring(0, 167) + '...'
    : description;

  return {
    title: fullTitle,
    description: optimizedDescription,
    keywords: [...new Set([...keywords, 'PDF', 'PDF tools', 'free', 'online', siteConfig.name])],
    authors: [{ name: siteConfig.creator }],
    creator: siteConfig.creator,
    publisher: siteConfig.name,
    robots: noIndex
      ? { index: false, follow: false }
      : {
        index: true,
        follow: true,
        'max-snippet': -1,
        'max-image-preview': 'large',
        'max-video-preview': -1,
      },
    icons: {
      icon: [
        { url: '/favicon.ico' },
        { url: '/favicon.svg', type: 'image/svg+xml' },
      ],
      shortcut: '/favicon.ico',
      apple: '/favicon.ico',
    },
    alternates: {
      canonical: canonicalUrl,
      languages: getAlternateUrls(path, locale, { englishOnly }),
    },
    verification: {
      google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION?.trim() || undefined,
    },
    openGraph: {
      type: 'website',
      locale: ogLocale,
      url: canonicalUrl,
      title: fullTitle,
      description: optimizedDescription,
      siteName: siteConfig.name,
      images: [
        {
          url: ogImage.startsWith('http') ? ogImage : `${siteConfig.url}${ogImage}`,
          width: 1200,
          height: 630,
          alt: fullTitle,
          type: 'image/png',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description: optimizedDescription,
      images: [ogImage.startsWith('http') ? ogImage : `${siteConfig.url}${ogImage}`],
      creator: siteConfig.creator,
    },
    category: 'technology',
  };
}

/**
 * Generate metadata for tool pages
 */
export function generateToolMetadata(options: ToolMetadataOptions): Metadata {
  const { locale, tool, content } = options;
  const path = `/tools/${tool.slug}`;

  // Enhance keywords with common PDF-related terms
  const enhancedKeywords = [
    ...content.keywords,
    'free',
    'online',
    'no registration',
    'browser-based',
    'secure',
    'private',
  ];

  return generateBaseMetadata({
    locale,
    path,
    title: content.seoTitle || content.title,
    description: content.metaDescription,
    keywords: enhancedKeywords,
  });
}

/**
 * Generate metadata for the root homepage (https://icreatepdf.com/)
 */
export function generateRootHomeMetadata(): Metadata {
  return generateBaseMetadata({
    locale: 'en',
    path: '',
    canonicalOverride: getRootCanonicalUrl(),
    title: 'Free Online PDF Tools — Merge, Compress & Convert, No Upload | iCreatePDF',
    description: '132 free PDF tools that run in your browser — merge, compress, split, convert and edit PDFs with zero uploads, no sign-up and no watermarks.',
    keywords: ['PDF tools', 'merge PDF', 'split PDF', 'compress PDF', 'convert PDF', 'free PDF tools', 'online PDF editor'],
  });
}

/**
 * Generate metadata for a localized homepage (e.g. /en, /ne)
 */
export function generateHomeMetadata(locale: Locale, translations?: { title: string; description: string }): Metadata {
  const defaultTitle = locale === 'en'
    ? 'Free Online PDF Tools — Merge, Compress & Convert, No Upload | iCreatePDF'
    : `${siteConfig.name} - Free Online PDF Tools`;
  const defaultDescription = locale === 'en'
    ? '132 free PDF tools that run in your browser — merge, compress, split, convert and edit PDFs with zero uploads, no sign-up and no watermarks.'
    : siteConfig.description;

  return generateBaseMetadata({
    locale,
    path: '',
    title: translations?.title || defaultTitle,
    description: translations?.description || defaultDescription,
    keywords: ['PDF tools', 'merge PDF', 'split PDF', 'compress PDF', 'convert PDF', 'free PDF tools', 'online PDF editor'],
  });
}

/**
 * Generate metadata for the tools listing page
 */
export function generateToolsListMetadata(locale: Locale, translations?: { title: string; description: string }): Metadata {
  const defaultTitle = locale === 'en'
    ? 'All Free PDF Tools Online — No Upload, No Sign-Up | iCreatePDF'
    : 'All PDF Tools';
  const defaultDescription = locale === 'en'
    ? 'Browse 132 free PDF tools to merge, compress, split, convert, edit and sign PDFs online. 100% private — files are processed in your browser, never uploaded.'
    : 'Browse 132 free PDF tools. Merge, split, compress, convert, edit, and secure your PDF files directly in your browser.';

  return generateBaseMetadata({
    locale,
    path: '/tools',
    title: translations?.title || defaultTitle,
    description: translations?.description || defaultDescription,
    keywords: ['PDF tools', 'all PDF tools', 'PDF editor', 'PDF converter', 'PDF merger', 'PDF splitter'],
  });
}

/**
 * Generate metadata for a category page
 */
export function generateCategoryMetadata(
  locale: Locale,
  category: string,
  categoryTitle: string,
  description?: string
): Metadata {
  return generateBaseMetadata({
    locale,
    path: `/tools/category/${category}`,
    title: `${categoryTitle} Tools`,
    description: description || `Free online ${categoryTitle} PDF tools. Private, fast, and 100% client-side processing in your browser with ${siteConfig.name}.`,
    keywords: [`${categoryTitle} PDF tools`, category, 'PDF tools', 'free PDF tools', 'online PDF editor'],
  });
}

/**
 * Generate metadata for the workflow page
 */
export function generateWorkflowMetadata(locale: Locale): Metadata {
  return generateBaseMetadata({
    locale,
    path: '/workflow',
    title: 'PDF Workflow Builder',
    description: `Automate multi-step PDF tasks with our visual pipeline builder on ${siteConfig.name}. Chain together merge, compress, protect, watermark, and conversion tools directly in your browser.`,
    keywords: ['PDF workflow', 'PDF automation', 'batch PDF processing', 'PDF pipeline', 'workflow builder'],
  });
}

/**
 * Generate metadata for the terms page
 */
export function generateTermsMetadata(locale: Locale): Metadata {
  return generateBaseMetadata({
    locale,
    path: '/terms',
    title: 'Terms of Service',
    description: `Terms and conditions for using ${siteConfig.name} client-side PDF tools and document processing utilities.`,
    keywords: ['terms of service', 'terms and conditions', 'legal', siteConfig.name],
  });
}

/**
 * Generate metadata for the security page
 */
export function generateSecurityMetadata(locale: Locale): Metadata {
  return generateBaseMetadata({
    locale,
    path: '/security',
    title: 'Security Architecture',
    description: `Learn how ${siteConfig.name} provides zero-upload, 100% client-side local PDF processing security and sandbox isolation.`,
    keywords: ['security', 'PDF security', 'client-side privacy', 'zero upload', 'WebAssembly security'],
  });
}

/**
 * Generate metadata for the cookie policy page
 */
export function generateCookiesMetadata(locale: Locale): Metadata {
  return generateBaseMetadata({
    locale,
    path: '/cookies',
    title: 'Cookie Policy',
    description: `Learn about ${siteConfig.name}'s transparent cookie and storage disclosures, including Google AdSense compliance.`,
    keywords: ['cookie policy', 'cookies', 'privacy', 'storage disclosures', siteConfig.name],
  });
}

/**
 * Generate metadata for the DMCA & Copyright page
 */
export function generateDmcaMetadata(locale: Locale): Metadata {
  return generateBaseMetadata({
    locale,
    path: '/dmca',
    title: 'DMCA & Copyright Compliance Policy',
    description: `Digital Millennium Copyright Act (DMCA) and Intellectual Property compliance policy for ${siteConfig.name}.`,
    keywords: ['dmca', 'copyright policy', 'intellectual property', 'takedown notices', siteConfig.name],
  });
}

/**
 * Generate metadata for the Disclaimer page
 */
export function generateDisclaimerMetadata(locale: Locale): Metadata {
  return generateBaseMetadata({
    locale,
    path: '/disclaimer',
    title: 'Disclaimer & Trademark Disclosures',
    description: `Legal disclaimers, trademark attributions, and service warranties for ${siteConfig.name} PDF utilities.`,
    keywords: ['disclaimer', 'trademarks', 'liability', 'legal notice', siteConfig.name],
  });
}

/**
 * Generate metadata for the press & media kit page
 */
export function generatePressMetadata(locale: Locale): Metadata {
  return generateBaseMetadata({
    locale,
    path: '/press',
    title: 'Press & Media Kit',
    description: `Press releases, brand assets, logos, and media resources for ${siteConfig.name}.`,
    keywords: ['press kit', 'media kit', 'brand assets', 'logos', siteConfig.name],
  });
}

/**
 * Generate metadata for the about page
 */
export function generateAboutMetadata(locale: Locale, translations?: { title: string; description: string }): Metadata {
  return generateBaseMetadata({
    locale,
    path: '/about',
    title: translations?.title || 'About',
    description: translations?.description || `Learn about ${siteConfig.name} - your free, private, and powerful PDF toolkit. All processing happens in your browser.`,
    keywords: ['about', 'PDF tools', 'privacy', 'browser-based'],
  });
}

/**
 * Generate metadata for the founder profile page
 */
export function generateFounderMetadata(locale: Locale): Metadata {
  return generateBaseMetadata({
    locale,
    path: '/about/founder',
    title: 'Meet the Founder - Sudip Mani Gautam',
    description: `Learn about Sudip Mani Gautam, the software engineer  behind ${siteConfig.name}, building 100% client-side WebAssembly PDF utilities.`,
    keywords: ['Sudip Mani Gautam', 'founder', 'iCreatePDF founder', 'privacy advocate', 'open source', 'WebAssembly engineer'],
  });
}

/**
 * Generate metadata for the FAQ page
 */
export function generateFaqMetadata(locale: Locale, translations?: { title: string; description: string }): Metadata {
  return generateBaseMetadata({
    locale,
    path: '/faq',
    title: translations?.title || 'Frequently Asked Questions',
    description: translations?.description || `Find answers to common questions about ${siteConfig.name}. Learn how to use our PDF tools effectively.`,
    keywords: ['FAQ', 'help', 'questions', 'PDF tools help'],
  });
}

/**
 * Generate metadata for the privacy page
 */
export function generatePrivacyMetadata(locale: Locale, translations?: { title: string; description: string }): Metadata {
  return generateBaseMetadata({
    locale,
    path: '/privacy',
    title: translations?.title || 'Privacy Policy',
    description: translations?.description || `${siteConfig.name} privacy policy. Your files never leave your device - all processing happens locally in your browser.`,
    keywords: ['privacy', 'security', 'data protection', 'local processing'],
  });
}

/**
 * Generate metadata for the contact page
 */
export function generateContactMetadata(locale: Locale, translations?: { title: string; description: string }): Metadata {
  return generateBaseMetadata({
    locale,
    path: '/contact',
    title: translations?.title || 'Contact Us',
    description: translations?.description || `Get in touch with ${siteConfig.name} team. We'd love to hear from you.`,
    keywords: ['contact', 'support', 'help', 'feedback'],
  });
}

/**
 * Convert locale to Open Graph locale format
 */
export function getOpenGraphLocale(locale: Locale): string {
  const ogLocaleMap: Record<Locale, string> = {
    en: 'en_US',
    ja: 'ja_JP',
    ko: 'ko_KR',
    es: 'es_ES',
    fr: 'fr_FR',
    de: 'de_DE',
    zh: 'zh_CN',
    'zh-TW': 'zh_TW',
    pt: 'pt_BR',
    ar: 'ar_AR',
    it: 'it_IT',
    id: 'id_ID',
    vi: 'vi_VN',
    ro: 'ro_RO',
    pl: 'pl_PL',
    ne: 'ne_NP',
    hi: 'hi_IN',
    ms: 'ms_MY',
  };
  return ogLocaleMap[locale] || 'en_US';
}

/**
 * Check if metadata contains all required fields
 */
export function validateMetadata(metadata: Metadata): {
  valid: boolean;
  missingFields: string[];
} {
  const requiredFields = ['title', 'description'];
  const requiredOgFields = ['title', 'description'];
  const requiredTwitterFields = ['card', 'title', 'description'];

  const missingFields: string[] = [];

  // Check base fields
  for (const field of requiredFields) {
    if (!metadata[field as keyof Metadata]) {
      missingFields.push(field);
    }
  }

  // Check Open Graph fields
  if (metadata.openGraph) {
    for (const field of requiredOgFields) {
      if (!metadata.openGraph[field as keyof typeof metadata.openGraph]) {
        missingFields.push(`og:${field}`);
      }
    }
  } else {
    missingFields.push('openGraph');
  }

  // Check Twitter Card fields
  if (metadata.twitter) {
    for (const field of requiredTwitterFields) {
      if (!metadata.twitter[field as keyof typeof metadata.twitter]) {
        missingFields.push(`twitter:${field}`);
      }
    }
  } else {
    missingFields.push('twitter');
  }

  return {
    valid: missingFields.length === 0,
    missingFields,
  };
}
