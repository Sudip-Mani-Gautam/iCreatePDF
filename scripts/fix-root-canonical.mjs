import fs from 'fs';
import path from 'path';

const targetDir = process.argv[2] || 'out';
const SITE_URL = 'https://icreatepdf.com';

// Next.js 15 strips the trailing slash from the root URL in static metadata when trailingSlash: false.
// Normalize root-level canonical, og:url, and x-default hreflang to https://icreatepdf.com/
// so they match sitemap.xml and the canonical homepage URL format exactly.
const rootHtmlFiles = fs
  .readdirSync(targetDir)
  .filter((f) => f.endsWith('.html'))
  .map((f) => path.join(targetDir, f));

let updated = 0;
for (const filePath of rootHtmlFiles) {
  const original = fs.readFileSync(filePath, 'utf8');
  const next = original
    .replace(
      new RegExp(`(<link[^>]*rel="canonical"[^>]*href=")${SITE_URL}(")`, 'gi'),
      `$1${SITE_URL}/$2`
    )
    .replace(
      new RegExp(`(<link[^>]*rel="alternate"[^>]*hrefLang="x-default"[^>]*href=")${SITE_URL}(")`, 'gi'),
      `$1${SITE_URL}/$2`
    )
    .replace(
      new RegExp(`(<meta[^>]*property="og:url"[^>]*content=")${SITE_URL}(")`, 'gi'),
      `$1${SITE_URL}/$2`
    );

  if (next !== original) {
    fs.writeFileSync(filePath, next, 'utf8');
    updated++;
  }
}

console.log(`[fix-root-canonical] Normalized root URL trailing slash in ${updated} HTML file(s).`);
