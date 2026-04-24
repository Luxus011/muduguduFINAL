require('dotenv').config();

// Support both DATABASE_URL (Render/Railway/PlanetScale format)
// and individual DB_* variables (local dev)
function makeConfig(extra = {}) {
  if (process.env.DATABASE_URL) {
    return {
      dialect: 'mysql',
      logging: false,
      dialectOptions: {
        ssl: {
          require: true,
          rejectUnauthorized: false, // Required for most cloud MySQL providers
        },
      },
      ...extra,
    };
  }

  return {
    username: process.env.DB_USER,
    password: process.env.DB_PASS,
    database: process.env.DB_NAME,
    host:     process.env.DB_HOST,
    port:     parseInt(process.env.DB_PORT) || 3306,
    dialect:  'mysql',
    logging:  false,
    ...extra,
  };
}

module.exports = {
  development: makeConfig(),
  production:  makeConfig({
    pool: { max: 10, min: 0, acquire: 30000, idle: 10000 },
  }),
};
