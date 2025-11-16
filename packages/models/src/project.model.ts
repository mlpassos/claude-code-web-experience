/**
 * Represents a project in the portfolio
 * @public
 */
export interface Project {
  /**
   * Unique identifier for the project
   */
  id: string;

  /**
   * Project title
   */
  title: string;

  /**
   * Short description of the project
   */
  description: string;

  /**
   * Array of technologies used
   */
  technologies: string[];

  /**
   * GitHub repository URL (optional)
   */
  githubUrl?: string;

  /**
   * Live demo URL (optional)
   */
  demoUrl?: string;

  /**
   * Project image URL (optional)
   */
  imageUrl?: string;

  /**
   * When the project was created
   */
  createdAt: Date;

  /**
   * Whether the project is featured on the homepage
   */
  featured: boolean;
}

/**
 * Collection of projects
 * @public
 */
export interface ProjectCollection {
  projects: Project[];
  total: number;
}
