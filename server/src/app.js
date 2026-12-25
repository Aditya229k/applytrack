import express from 'express';
import cors from 'cors';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  listApplications, createApplication, updateApplication,
  deleteApplication, getStats, validateApplication,
} from './store.js';
import { scoreMatch } from './match.js';

const defaultClientDist = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  '../../client/dist',
);

// One deployable service: the API serves the built React client in
// production, so a single free-tier host gives a live demo with no
// CORS or separate frontend URL to configure. In local dev the Vite
// dev server (port 5173) proxies /api here instead.
export function createApp({ clientDist = defaultClientDist } = {}) {
  const app = express();
  app.use(cors());
  app.use(express.json({ limit: '1mb' }));

  app.get('/api/health', (_req, res) => res.json({ ok: true, service: 'applytrack-api' }));

  app.get('/api/applications', (req, res) => {
    res.json(listApplications({ search: req.query.search || '', status: req.query.status || '' }));
  });

  app.post('/api/applications', (req, res) => {
    const errors = validateApplication(req.body || {});
    if (errors.length) return res.status(400).json({ errors });
    return res.status(201).json(createApplication(req.body));
  });

  app.patch('/api/applications/:id', (req, res) => {
    const errors = validateApplication(req.body || {}, { partial: true });
    if (errors.length) return res.status(400).json({ errors });
    const updated = updateApplication(Number(req.params.id), req.body || {});
    if (!updated) return res.status(404).json({ errors: ['application not found'] });
    return res.json(updated);
  });

  app.delete('/api/applications/:id', (req, res) => {
    if (!deleteApplication(Number(req.params.id))) {
      return res.status(404).json({ errors: ['application not found'] });
    }
    return res.status(204).end();
  });

  app.get('/api/stats', (_req, res) => res.json(getStats()));

  app.post('/api/match', (req, res) => {
    const { jobDescription = '', resume = '' } = req.body || {};
    if (!jobDescription.trim() || !resume.trim()) {
      return res.status(400).json({ errors: ['jobDescription and resume are required'] });
    }
    return res.json(scoreMatch(jobDescription, resume));
  });

  app.use('/api', (_req, res) => res.status(404).json({ errors: ['not found'] }));

  const indexHtml = path.join(clientDist, 'index.html');
  if (existsSync(indexHtml)) {
    app.use(express.static(clientDist));
    app.get('*', (_req, res) => res.sendFile(indexHtml));
  }

  return app;
}
