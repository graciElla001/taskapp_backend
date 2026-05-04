const { Pool } = require("pg");

const pool = new Pool({
  host: "<YOUR-RDS-ENDPOINT>",
  user: "<YOUR-USERNAME>",
  password: "<YOUR-PASSWORD>",
  database: "<YOUR-DATABASE-NAME>",
  port: 5432,
  ssl: {
    rejectUnauthorized: false
  }
});

module.exports = pool;