import express, { type Express } from 'express';
import cors from 'cors';
import { createLogger } from './logger.js';
import { projectsRouter } from './routes/projects.js';
import { blogRouter } from './routes/blog.js';
import { contactRouter } from './routes/contact.js';

const logger = createLogger();
const app: Express = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Logging middleware
app.use((req, _res, next) => {
  logger.info(`${req.method} ${req.path}`);
  next();
});

// Routes
app.use('/api/projects', projectsRouter);
app.use('/api/blog', blogRouter);
app.use('/api/contact', contactRouter);

// Health check
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Start server
app.listen(PORT, () => {
  logger.info(`Server running on port ${PORT}`);
  logger.info(`Health check: http://localhost:${PORT}/api/health`);
});

export default app;
