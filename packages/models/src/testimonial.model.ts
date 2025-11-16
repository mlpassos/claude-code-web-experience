/**
 * Represents a client testimonial
 * @public
 */
export interface Testimonial {
  /**
   * Unique identifier for the testimonial
   */
  id: string;

  /**
   * Name of the person giving the testimonial
   */
  name: string;

  /**
   * Their role/position (optional)
   */
  role?: string;

  /**
   * Company or organization name (optional)
   */
  company?: string;

  /**
   * The testimonial quote
   */
  quote: string;

  /**
   * Related project ID if applicable (optional)
   */
  projectId?: string;

  /**
   * URL to avatar/photo (optional)
   */
  avatarUrl?: string;
}
