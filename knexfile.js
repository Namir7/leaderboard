module.exports = {
  development: {
    client: "pg",
    connection: {
      host: process.env.DB_HOST ?? 'localhost',
      port: Number(process.env.DB_PORT ?? 5432),
      user: process.env.DB_USER ?? 'admin',
      password: process.env.DB_PASSWORD ?? 'admin',
      database: process.env.DB_NAME ?? 'statistics',
    },
    migrations: { directory: "./migrations" },
    seeds: { directory: "./seeds" },
  },
};
