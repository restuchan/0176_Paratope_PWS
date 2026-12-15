require('dotenv').config();
const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'Paratope API: Immunology Knowledge Management System',
    version: '1.0.0',
  });
});

const PORT = process.env.PORT || 3000;

// Listener hanya jalan di lokal, di Vercel app cukup diekspor
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Server Paratope berjalan di http://localhost:${PORT}`);
  });
}

module.exports = app;