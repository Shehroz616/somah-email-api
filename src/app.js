import 'dotenv/config';
import express from 'express';
import contactRouter from './routes/contact.routes.js';

function normalizeOrigin(value) {
  try {
    const url = new URL(value);
    if (url.protocol !== 'http:' && url.protocol !== 'https:') {
      return null;
    }
    return url.origin;
  } catch {
    return null;
  }
}

const allowedOrigins = new Set(
  (process.env.ALLOWED_ORIGINS || '')
    .split(',')
    .map((origin) => normalizeOrigin(origin.trim()))
    .filter(Boolean),
);
if (allowedOrigins.size === 0) {
  throw new Error('ALLOWED_ORIGINS must contain at least one browser origin');
}

const app = express();
app.set("trust proxy", 1);
app.disable('x-powered-by');
app.use((req, res, next) => {
  const origin = req.get('Origin');

  if (!origin && req.path === '/health' && req.method === 'GET') {
    return next();
  }

  if (!origin || !allowedOrigins.has(normalizeOrigin(origin))) {
    return res.status(403).json({ error: 'This website is not allowed to submit enquiries.' });
  }

  res.setHeader('Access-Control-Allow-Origin', origin);
  res.setHeader('Vary', 'Origin');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.sendStatus(204);
  }

  return next();
});
app.use(express.json({ limit: '10kb' }));

app.get('/health', (_req, res) => {
  res.json({ status: 'ok' });
});

app.use('/api/contact', contactRouter);

app.use((error, _req, res, _next) => {
  if (error instanceof SyntaxError && 'body' in error) {
    return res.status(400).json({ error: 'Please provide valid JSON.' });
  }
  if (error?.type === 'entity.too.large') {
    return res.status(413).json({ error: 'The request is too large.' });
  }
  console.error('Unhandled API error:', error instanceof Error ? error.message : error);
  return res.status(500).json({ error: 'An unexpected error occurred. Please try again later.' });
});

export default app;
