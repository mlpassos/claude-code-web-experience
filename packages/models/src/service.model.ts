/**
 * Represents a service offered (AI development, consulting, etc.)
 * @public
 */
export interface Service {
  /**
   * Unique identifier for the service
   */
  id: string;

  /**
   * URL-friendly slug for the service
   */
  slug: string;

  /**
   * Service title
   */
  title: string;

  /**
   * Short description (elevator pitch)
   */
  shortDescription: string;

  /**
   * Detailed description with features and benefits (optional)
   */
  longDescription?: string;

  /**
   * Service category
   */
  category: 'site' | 'wordpress' | 'bot' | 'app' | 'consulting' | 'automation' | string;

  /**
   * Array of tags/keywords for the service
   */
  tags: string[];

  /**
   * Whether this service should be highlighted on the homepage
   */
  highlighted: boolean;

  /**
   * Estimated delivery time (e.g., "2-4 weeks")
   */
  estimatedDelivery?: string;

  /**
   * Starting price in BRL (optional)
   */
  startingPrice?: number;
}

/**
 * Collection of services
 * @public
 */
export interface ServiceCollection {
  services: Service[];
  total: number;
}
