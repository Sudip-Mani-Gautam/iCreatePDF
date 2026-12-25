/**
 * SEO Module Exports
 * 
 * @module lib/seo
 */

// Metadata generation
export {
  SITEMAP_LOCALES,
  generateBaseMetadata,
  generateToolMetadata,
  generateRootHomeMetadata,
  generateHomeMetadata,
  generateToolsListMetadata,
  generateCategoryMetadata,
  generateWorkflowMetadata,
  generateAboutMetadata,
  generateFounderMetadata,
  generateFaqMetadata,
  generatePrivacyMetadata,
  generateTermsMetadata,
  generateSecurityMetadata,
  generateCookiesMetadata,
  generateDmcaMetadata,
  generateDisclaimerMetadata,
  generatePressMetadata,
  generateContactMetadata,
  getRootCanonicalUrl,
  getCanonicalUrl,
  getAlternateUrls,
  getOpenGraphLocale,
  validateMetadata,
  type SitemapLocale,
  type BaseMetadataOptions,
  type PageMetadataOptions,
  type ToolMetadataOptions,
} from './metadata';

// Structured data generation
export {
  generateWebApplicationSchema,
  generateSoftwareApplicationSchema,
  generateFAQPageSchema,
  generateWebSiteSchema,
  generateOrganizationSchema,
  generateBreadcrumbSchema,
  generateToolPageStructuredData,
  generateHowToSchema,
  generateWebPageSchema,
  serializeStructuredData,
  validateSoftwareApplicationSchema,
  validateFAQPageSchema,
  type WebApplicationSchema,
  type SoftwareApplicationSchema,
  type FAQPageSchema,
  type WebSiteSchema,
  type OrganizationSchema,
  type BreadcrumbListSchema,
  type HowToSchema,
  type WebPageSchema,
} from './structured-data';
