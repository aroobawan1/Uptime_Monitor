const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '../.env') });
const { Pool } = require('pg');

const dbConfig = {
    user: process.env.DB_USER,
    host: process.env.DB_HOST,
    database: process.env.DB_NAME,
    password: process.env.DB_PASSWORD,
    port: Number(process.env.DB_PORT || 5432),
};

if (process.env.DB_HOST && process.env.DB_HOST.includes('rds.amazonaws.com')) {
    dbConfig.ssl = {
        rejectUnauthorized: false,
    };
}

const pool = new Pool(dbConfig);

module.exports = pool;




