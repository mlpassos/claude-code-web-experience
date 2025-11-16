import { readFileSync } from 'fs';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';
import YAML from 'yaml';
import type { Project, BlogPost } from '@mlpassos/models';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

export function loadProjects(): Project[] {
  try {
    const filePath = resolve(__dirname, '../data/projects.yml');
    const fileContents = readFileSync(filePath, 'utf8');
    const data = YAML.parse(fileContents);

    return data.projects.map((p: any) => ({
      ...p,
      createdAt: new Date(p.createdAt),
    }));
  } catch (error) {
    console.error('Error loading projects:', error);
    return [];
  }
}

export function loadBlogPosts(): BlogPost[] {
  try {
    const filePath = resolve(__dirname, '../data/blog-posts.yml');
    const fileContents = readFileSync(filePath, 'utf8');
    const data = YAML.parse(fileContents);

    return data.posts.map((p: any) => ({
      ...p,
      publishedAt: new Date(p.publishedAt),
      updatedAt: p.updatedAt ? new Date(p.updatedAt) : undefined,
    }));
  } catch (error) {
    console.error('Error loading blog posts:', error);
    return [];
  }
}
