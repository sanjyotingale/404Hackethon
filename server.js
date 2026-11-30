/**
 * Mochi Post — Express Static & True-404 Server
 *
 * Serves static HTML/CSS/vanilla JS from /public.
 * - GET /        -> 200 OK (sunny daytime post office)
 * - GET /about   -> 200 OK
 * - GET /contact -> 200 OK
 * - GET /healthz -> 200 OK (health check)
 * - Any unknown route (all HTTP methods, shallow or nested) -> 404 Not Found
 *   serving public/404.html (never 200, never a redirect).
 */

import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const publicDir = path.join(__dirname, 'public');

const app = express();
const PORT = Number(process.env.PORT) || 3000;

// Disable Express fingerprint header
app.disable('x-powered-by');

// Baseline security headers for all responses
app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('Permissions-Policy', 'interest-cohort=()');
  res.setHeader(
    'Content-Security-Policy',
    "default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; font-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'"
  );
  next();
});

// Health endpoint for container orchestration & uptime probes
app.get('/healthz', (req, res) => {
  res.status(200).json({ status: 'ok', service: 'mochi-post' });
});

// Explicit daytime routes (200 OK)
app.get('/', (req, res) => {
  res.status(200).sendFile(path.join(publicDir, 'index.html'));
});

app.get('/about', (req, res) => {
  res.status(200).sendFile(path.join(publicDir, 'about.html'));
});

app.get('/contact', (req, res) => {
  res.status(200).sendFile(path.join(publicDir, 'contact.html'));
});

// Direct hits to /404 or /404.html must still return HTTP 404
app.all(['/404', '/404.html'], (req, res) => {
  res.status(404).sendFile(path.join(publicDir, '404.html'));
});

// Static assets under /public (/css/*, /js/*, /favicon.svg)
app.use(
  express.static(publicDir, {
    index: false,
    fallthrough: true
  })
);

// Final catch-all: every unknown path and non-GET method gets HTTP 404 + dusk 404 page
app.use((req, res) => {
  res.status(404).sendFile(path.join(publicDir, '404.html'));
});

// Graceful server error handler (never leaks stack traces to clients)
app.use((err, req, res, _next) => {
  console.error('Server error:', err);
  if (res.headersSent) {
    return;
  }
  res.status(500).type('text/plain').send('Mochi Post encountered an unexpected dispatch error.');
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Mochi Post server listening on http://localhost:${PORT}`);
});
