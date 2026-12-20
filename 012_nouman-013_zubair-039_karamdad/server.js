require('dotenv').config();
const express = require('express');
const path = require('path');

const app = express();

app.all('/api/:name', async (req, res) => {
  try {
    const mod = require('./api/' + req.params.name + '.js');
    const handler = mod.default || mod;
    await handler(req, res);
  } catch (err) {
    console.error(err);
    if (!res.headersSent) res.status(500).json({ error: err.message });
  }
});

app.use(express.static(__dirname));

app.listen(3000, () =>
  console.log('Ready: http://localhost:3000/pages/html/cropassistance.html')
);