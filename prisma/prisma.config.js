require('dotenv/config');
const { defineConfig, env } = require('@prisma/config');

module.exports = defineConfig({
  schema: './models',
  migrations: {
    path: './migrations',
  },
  datasource: {
    url: env('DATABASE_URL'),
  },
});

