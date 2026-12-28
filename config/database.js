require('dotenv').config();
const { Sequelize } = require('sequelize');

const isProduction = process.env.NODE_ENV === 'production';

// Supabase menambahkan parameter query (sslmode, dll) pada POSTGRES_URL.
// Dibuang agar pengaturan SSL diatur sepenuhnya oleh dialectOptions di bawah.
const url = process.env.POSTGRES_URL
  ? process.env.POSTGRES_URL.split('?')[0]
  : null;

const sequelize = url
  ? new Sequelize(url, {
      dialect: 'postgres',
      dialectModule: require('pg'),
      logging: false,
      dialectOptions: isProduction
        ? { ssl: { require: true, rejectUnauthorized: false } }
        : {},
    })
  : new Sequelize(
      process.env.DB_DATABASE,
      process.env.DB_USER,
      process.env.DB_PASS,
      {
        host: process.env.DB_HOST,
        port: process.env.DB_PORT,
        dialect: process.env.DB_DIALECT || 'postgres',
        dialectModule: require('pg'),
        logging: false,
      }
    );

module.exports = sequelize;