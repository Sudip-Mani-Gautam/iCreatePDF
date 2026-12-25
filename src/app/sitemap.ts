/**
 * Sitemap Generation
 * Generates sitemap.xml with only canonical, indexable English (en) and Nepali (ne) URLs
 * plus the root homepage (https://icreatepdf.com/).
 *
 * @see https://nextjs.org/docs/app/api-reference/file-conventions/metadata/sitemap
 */

import { MetadataRoute } from 'next';
import { siteConfig } from '@/config/site';
import { SITEMAP_LOCALES, type SitemapLocale } from '@/lib/seo/metadata';
import { getAllTools } from '@/config/tools';
import { getAllBlogPosts } from '@/config/blog-posts';
import { TOOL_CATEGORIES } from '@/types/tool';

// Required for static export
export const dynamic = 'force-static';

/**
 * Honest last-modified date reflecting actual site content updates
 * (does not fake a daily timestamp on unchanged pages).
 */
const CONTENT_LAST_MODIFIED = new Date('2026-12-25T00:00:00.000Z');

/**
 * Static indexable pages that exist for both en and ne
 */
const STATIC_PAGES = [
  '',
  '/tools',
  '/workflow',
  '/about',
  '/about/founder',
  '/faq',
  '/privacy',
  '/terms',
  '/security',
  '/cookies',
  '/press',
  '/contact',
  '/help',
  '/dmca',
  '/disclaimer',
] as const;

function getSitemapAlternates(path: string): Record<string, string> {
  const result: Record<string, string> = {};
  for (const loc of SITEMAP_LOCALES) {
    result[loc] = `${siteConfig.url}/${loc}${path}`;
  }
  result['x-default'] = path === '' ? `${siteConfig.url}/` : `${siteConfig.url}/en${path}`;
  return result;
}

/**
 * Generate sitemap entries for a specific primary locale (en or ne)
 */
function generateLocaleEntries(locale: SitemapLocale): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];

  // Static pages
  for (const pagePath of STATIC_PAGES) {
    entries.push({
      url: `${siteConfig.url}/${locale}${pagePath}`,
      lastModified: CONTENT_LAST_MODIFIED,
      alternates: {
        languages: getSitemapAlternates(pagePath),
      },
    });
  }

  // Tool category pages
  for (const category of TOOL_CATEGORIES) {
    const categoryPath = `/tools/category/${category}`;
    entries.push({
      url: `${siteConfig.url}/${locale}${categoryPath}`,
      lastModified: CONTENT_LAST_MODIFIED,
      alternates: {
        languages: getSitemapAlternates(categoryPath),
      },
    });
  }

  // Tool pages
  const tools = getAllTools();
  for (const tool of tools) {
    const toolPath = `/tools/${tool.slug}`;
    entries.push({
      url: `${siteConfig.url}/${locale}${toolPath}`,
      lastModified: CONTENT_LAST_MODIFIED,
      alternates: {
        languages: getSitemapAlternates(toolPath),
      },
    });
  }

  // Blog index & posts exist as indexable pages in English only
  if (locale === 'en') {
    const blogPosts = getAllBlogPosts();
    const latestBlogDate = blogPosts.reduce<Date>((latest, post) => {
      const d = new Date(post.updatedAt || post.publishedAt);
      return d > latest ? d : latest;
    }, CONTENT_LAST_MODIFIED);

    entries.push({
      url: `${siteConfig.url}/en/blog`,
      lastModified: latestBlogDate,
    });

    for (const post of blogPosts) {
      entries.push({
        url: `${siteConfig.url}/en/blog/${post.slug}`,
        lastModified: new Date(post.updatedAt || post.publishedAt),
      });
    }
  }

  return entries;
}

/**
 * Generate the complete sitemap
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const allEntries: MetadataRoute.Sitemap = [
    // Root canonical homepage
    {
      url: `${siteConfig.url}/`,
      lastModified: CONTENT_LAST_MODIFIED,
      alternates: {
        languages: getSitemapAlternates(''),
      },
    },
  ];

  for (const locale of SITEMAP_LOCALES) {
    allEntries.push(...generateLocaleEntries(locale));
  }

  return allEntries;
}

/**
 * Get total number of URLs in sitemap
 * Useful for testing and validation
 */
export function getSitemapUrlCount(): number {
  const tools = getAllTools();
  const blogPosts = getAllBlogPosts();
  const perLocaleCount = STATIC_PAGES.length + TOOL_CATEGORIES.length + tools.length;
  return 1 + perLocaleCount * SITEMAP_LOCALES.length + 1 + blogPosts.length;
}
