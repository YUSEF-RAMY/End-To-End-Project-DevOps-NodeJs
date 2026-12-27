const express = require('express');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;
const API_URL = process.env.API_URL || 'http://localhost:3001';

app.get('/config.js', (req, res) => {
  res.type('application/javascript');
  res.send(`window.API_URL = ${JSON.stringify(API_URL)};`);
});

app.use(express.static(path.join(__dirname, 'public')));

app.listen(PORT, () => {
  console.log(`Web listening on http://localhost:${PORT} (API: ${API_URL})`);
});
