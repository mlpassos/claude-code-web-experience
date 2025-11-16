import { describe, it, expect } from 'vitest';
import type { Project, ProjectCollection } from '../src/project.model.js';

describe('Project Model', () => {
  it('should create a valid project object', () => {
    const project: Project = {
      id: '1',
      title: 'Test Project',
      description: 'A test project',
      technologies: ['TypeScript', 'React'],
      createdAt: new Date(),
      featured: true,
    };

    expect(project.id).toBe('1');
    expect(project.title).toBe('Test Project');
    expect(project.technologies).toHaveLength(2);
    expect(project.featured).toBe(true);
  });

  it('should create a project collection', () => {
    const collection: ProjectCollection = {
      projects: [],
      total: 0,
    };

    expect(collection.projects).toEqual([]);
    expect(collection.total).toBe(0);
  });
});
