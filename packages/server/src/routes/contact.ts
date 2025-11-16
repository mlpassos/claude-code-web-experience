import { Router, type Router as ExpressRouter } from 'express';
import { createLogger } from '../logger.js';

const logger = createLogger();

export const contactRouter: ExpressRouter = Router();

contactRouter.post('/', (req, res) => {
  const { name, email, subject, message } = req.body;

  if (!name || !email || !subject || !message) {
    res.status(400).json({ error: 'All fields are required' });
    return;
  }

  // In a real app, you would save this to a database or send an email
  logger.info(`Contact message received from ${name} (${email})`);

  res.status(201).json({
    success: true,
    message: 'Message received successfully',
  });
});
