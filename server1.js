const express = require('express');
const path = require('path');

const app = express();

// Host app - served at root
app.use(express.static(path.join(__dirname, 'apps/remote/dist')));

// Remote app - served at /remote
app.use('/remote', express.static(path.join(__dirname, 'apps/remote/dist')));

// Serve index.html for client-side routing
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'apps/remote/dist/index.html'));
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Server2 running at http://localhost:${PORT}`);
});
