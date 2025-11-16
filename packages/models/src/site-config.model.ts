import type { SocialLinks } from './contact.model.js';

/**
 * Site-wide configuration and content
 * @public
 */
export interface SiteConfig {
  /**
   * Hero section title
   */
  heroTitle: string;

  /**
   * Hero section subtitle
   */
  heroSubtitle: string;

  /**
   * Primary call-to-action button label
   */
  primaryCtaLabel: string;

  /**
   * Primary call-to-action button href
   */
  primaryCtaHref: string;

  /**
   * Secondary call-to-action button label (optional)
   */
  secondaryCtaLabel?: string;

  /**
   * Secondary call-to-action button href (optional)
   */
  secondaryCtaHref?: string;

  /**
   * SEO title tag
   */
  seoTitle: string;

  /**
   * SEO meta description
   */
  seoDescription: string;

  /**
   * Social media profile links
   */
  socialLinks: SocialLinks;
}
