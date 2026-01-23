const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3001;

// Serve static files from dist directory
app.use(express.static(path.join(__dirname, 'dist/car-promo-2/browser')));

// Handle all routes - return index.html for SPA
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'dist/car-promo-2/browser/index.html'));
});

app.listen(PORT, () => {
  console.log(`🚀 Premium Auto Selection running on port ${PORT}`);
});









