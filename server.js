const express = require('express');
const path = require('path');

const app = express();

// Host app - served at root
app.use(express.static(path.join(__dirname, 'apps/host/dist')));

// Remote app - served at /remote
app.use('/remote', express.static(path.join(__dirname, 'apps/remote/dist')));

// Serve index.html for client-side routing
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'apps/host/dist/index.html'));
});

app.get('/remote/', (req, res) => {
  res.status(404).send("NOT founfd");
});

const PORT = process.env.PORT || 3000;
const REMOTE_PORT = process.env.REMOTE_PORT || 3001;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
  console.log(`Remote app available at http://localhost:${REMOTE_PORT}`);
});
