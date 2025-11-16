import { Router, type Router as ExpressRouter } from 'express';
import type { ProjectCollection } from '@mlpassos/models';
import { loadProjects } from '../data-loader.js';

export const projectsRouter: ExpressRouter = Router();

projectsRouter.get('/', (_req, res) => {
  const projects = loadProjects();
  const collection: ProjectCollection = {
    projects,
    total: projects.length,
  };
  res.json(collection);
});

projectsRouter.get('/:id', (req, res) => {
  const projects = loadProjects();
  const project = projects.find((p) => p.id === req.params.id);

  if (!project) {
    res.status(404).json({ error: 'Project not found' });
    return;
  }

  res.json(project);
});
