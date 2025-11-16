import { Router, type Router as ExpressRouter } from 'express';
import type { BlogPostCollection } from '@mlpassos/models';
import { loadBlogPosts } from '../data-loader.js';

export const blogRouter: ExpressRouter = Router();

blogRouter.get('/', (_req, res) => {
  const posts = loadBlogPosts();
  const collection: BlogPostCollection = {
    posts,
    total: posts.length,
  };
  res.json(collection);
});

blogRouter.get('/:id', (req, res) => {
  const posts = loadBlogPosts();
  const post = posts.find((p) => p.id === req.params.id);

  if (!post) {
    res.status(404).json({ error: 'Blog post not found' });
    return;
  }

  res.json(post);
});
