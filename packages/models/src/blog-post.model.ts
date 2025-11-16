/**
 * Represents a blog post
 * @public
 */
export interface BlogPost {
  /**
   * Unique identifier for the blog post
   */
  id: string;

  /**
   * Blog post title
   */
  title: string;

  /**
   * Short excerpt or summary
   */
  excerpt: string;

  /**
   * Full content of the blog post (markdown)
   */
  content: string;

  /**
   * Author name
   */
  author: string;

  /**
   * Publication date
   */
  publishedAt: Date;

  /**
   * Last update date (optional)
   */
  updatedAt?: Date;

  /**
   * Array of tags/categories
   */
  tags: string[];

  /**
   * Featured image URL (optional)
   */
  imageUrl?: string;

  /**
   * Whether the post is published
   */
  published: boolean;
}

/**
 * Collection of blog posts
 * @public
 */
export interface BlogPostCollection {
  posts: BlogPost[];
  total: number;
}
