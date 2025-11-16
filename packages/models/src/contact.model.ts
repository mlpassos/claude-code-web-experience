/**
 * Represents a contact form submission
 * @public
 */
export interface ContactMessage {
  /**
   * Sender's name
   */
  name: string;

  /**
   * Sender's email
   */
  email: string;

  /**
   * Subject of the message
   */
  subject: string;

  /**
   * Message content
   */
  message: string;

  /**
   * When the message was sent
   */
  sentAt: Date;

  /**
   * Service the user is interested in (optional)
   */
  serviceId?: string;

  /**
   * Budget range the user has in mind (optional)
   */
  budgetRange?: string;
}

/**
 * Social media links
 * @public
 */
export interface SocialLinks {
  /**
   * GitHub profile URL
   */
  github?: string;

  /**
   * LinkedIn profile URL
   */
  linkedin?: string;

  /**
   * Twitter/X profile URL
   */
  twitter?: string;

  /**
   * Email address
   */
  email?: string;
}
