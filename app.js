const express = require('express');
const profileRoutes = require('./routes/profileRoutes');

const app = express();
app.use(express.json());
app.use('/api/profiles', profileRoutes);

app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

app.use((err, req, res, next) => {
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'Invalid JSON' });
  }
  if (err.status >= 400 && err.status < 500) {
    return res.status(400).json({ error: 'Invalid request' });
  }

  console.error(err);
  res.status(500).json({ error: 'Internal server error' });
});

if (require.main === module) {
  app.listen(3000, (err) => {
    if (err) throw err;
    console.log('Server running at http://localhost:3000');
  });
}

module.exports = app;
