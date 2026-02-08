const express = require('express');
const pkg = require('../package.json');
const { listEvidence, createEvidence } = require('./controllers/evidenceController');

const app = express();

app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.get('/version', (req, res) => {
  const metadata = {
    service: pkg.name || 'legal_ai_engine',
    version: pkg.version || '0.0.0',
    node: process.version,
    environment: process.env.NODE_ENV || 'development',
    commit: process.env.COMMIT || 'unknown',
    uptime_seconds: Math.round(process.uptime()),
    timestamp: new Date().toISOString(),
  };

  res.json(metadata);
});

app.get('/api/evidence', listEvidence);
app.post('/api/evidence', createEvidence);

module.exports = app;
