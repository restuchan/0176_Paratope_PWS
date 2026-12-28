require('dotenv').config();
const express = require('express');
const cors = require('cors');
const sequelize = require('./config/database');
require('./models');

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

app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/immune-cells', require('./routes/immuneCellRoutes'));
app.use('/api/antibodies', require('./routes/antibodyRoutes'));
app.use('/api/antigens', require('./routes/antigenRoutes'));
app.use('/api/references', require('./routes/referenceRoutes'));
app.use('/api/mechanisms', require('./routes/immuneMechanismRoutes'));
app.use('/api/bookmarks', require('./routes/bookmarkRoutes'));

const swaggerSpec = require('./config/swagger');

app.get('/api-docs.json', (req, res) => {
  res.setHeader('Content-Type', 'application/json');
  res.send(swaggerSpec);
});

app.get('/api-docs', (req, res) => {
  res.send(`<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8" />
  <title>Paratope API — Swagger UI</title>
  <link rel="stylesheet" href="https://unpkg.com/swagger-ui-dist@5/swagger-ui.css" />
</head>
<body>
  <div id="swagger-ui"></div>
  <script src="https://unpkg.com/swagger-ui-dist@5/swagger-ui-bundle.js"></script>
  <script>
    window.onload = () => {
      SwaggerUIBundle({
        url: '/api-docs.json',
        dom_id: '#swagger-ui',
        persistAuthorization: true,
      });
    };
  </script>
</body>
</html>`);
});

const { notFound, errorHandler } = require('./middleware/errorHandler');
app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 3000;

// Listener hanya jalan di lokal, di Vercel app cukup diekspor
if (require.main === module) {
  sequelize
    .authenticate()
    .then(() => {
      console.log('Koneksi database PostgreSQL berhasil');
      app.listen(PORT, () => {
        console.log(`Server Paratope berjalan di http://localhost:${PORT}`);
      });
    })
    .catch((error) => {
      console.error('Gagal terhubung ke database:', error.message);
      process.exit(1);
    });
}

module.exports = app;