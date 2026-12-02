import { Router } from 'express';
import { submitContact } from '../controllers/contact.controller.js';
import { contactRateLimiter } from '../middleware/rateLimiter.js';
import { validateContact } from '../middleware/validate.js';

const contactRouter = Router();

contactRouter.post('/', contactRateLimiter, validateContact, submitContact);

export default contactRouter;
