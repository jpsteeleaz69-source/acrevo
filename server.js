const express = require('express');
const path = require('path');
const fs = require('fs').promises;
const app = express();
const contentPath = path.join(__dirname, 'content', 'site.json');
const propertiesPath = path.join(__dirname, 'data', 'properties.json');

app.use(express.json());
app.use(express.static(path.join(__dirname)));

app.get('/api/site-content', async (req, res) => {
  try {
    const payload = await fs.readFile(contentPath, 'utf-8');
    res.setHeader('Content-Type', 'application/json');
    res.send(payload);
  } catch (error) {
    res.status(500).json({ error: 'Unable to load site content' });
  }
});

app.post('/api/site-content', async (req, res) => {
  const body = req.body;
  if (!body || typeof body !== 'object') {
    return res.status(400).json({ error: 'Invalid request body' });
  }

  const payload = {
    hero: body.hero || '',
    subtitle: body.subtitle || '',
    pills: Array.isArray(body.pills) ? body.pills : [],
    emailPlaceholder: body.emailPlaceholder || 'Enter your email address'
  };

  try {
    await fs.writeFile(contentPath, JSON.stringify(payload, null, 2), 'utf-8');
    res.json({ status: 'ok' });
  } catch (error) {
    res.status(500).json({ error: 'Unable to save site content' });
  }
});

app.get('/api/properties', async (req, res) => {
  try {
    const payload = await fs.readFile(propertiesPath, 'utf-8');
    res.setHeader('Content-Type', 'application/json');
    res.send(payload);
  } catch (error) {
    res.status(500).json({ error: 'Unable to load property data' });
  }
});

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`Acrevo local server listening on http://localhost:${port}`);
});
