import type { Metadata } from 'next';
import { NextIntlClientProvider } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fontVariables } from '@/lib/fonts';
import { SkipLink } from '@/components/common/SkipLink';
import { CookieConsentBanner } from '@/components/common/CookieConsentBanner';
import { NotificationPrompt } from '@/components/notifications/NotificationPrompt';
import { JsonLd } from '@/components/seo/JsonLd';
import {
  generateRootHomeMetadata,
  generateWebSiteSchema,
  generateOrganizationSchema,
} from '@/lib/seo';
import { tools } from '@/config/tools';
import { getToolContent } from '@/config/tool-content';
import HomePageClient from './[locale]/HomePageClient';

export const metadata: Metadata = generateRootHomeMetadata();

function loadEnglishMessages(): Record<string, unknown> {
  const raw = readFileSync(join(process.cwd(), 'messages', 'en.json'), 'utf8').replace(/^\uFEFF/, '');
  return JSON.parse(raw) as Record<string, unknown>;
}

export default async function RootPage() {
  setRequestLocale('en');
  const messages = loadEnglishMessages();

  const localizedToolContent = tools.reduce((acc, tool) => {
    const content = getToolContent('en', tool.id);
    if (content) {
      acc[tool.id] = {
        title: content.title,
        description: content.metaDescription,
      };
    }
    return acc;
  }, {} as Record<string, { title: string; description: string }>);

  const websiteSchema = generateWebSiteSchema();
  const organizationSchema = generateOrganizationSchema();

  return (
    <NextIntlClientProvider messages={messages} locale="en">
      <div
        lang="en"
        dir="ltr"
        suppressHydrationWarning
        className={`${fontVariables} min-h-screen bg-background text-foreground antialiased font-sans`}
      >
        <SkipLink targetId="main-content">Skip to main content</SkipLink>
        <JsonLd data={[websiteSchema, organizationSchema]} />
        <HomePageClient locale="en" localizedToolContent={localizedToolContent} />
        <CookieConsentBanner locale="en" />
        <NotificationPrompt />
      </div>
    </NextIntlClientProvider>
  );
}
