const pool = require('./db');

async function monitor() {
    const sqlQuery = `
        CREATE TABLE IF NOT EXISTS monitorData(
            id SERIAL PRIMARY KEY,
            url TEXT UNIQUE NOT NULL,
            time TEXT NOT NULL,
            status TEXT NOT NULL,
            active BOOLEAN DEFAULT true
        )
    `;
    await pool.query(sqlQuery);
}

async function addMonitor(url, time, status) {
    await monitor();

    const sqlQuery = `
        INSERT INTO monitorData(url, time, status)
        VALUES ($1, $2, $3)
        ON CONFLICT (url)
        DO UPDATE SET time = EXCLUDED.time, status = EXCLUDED.status
    `;

    await pool.query(sqlQuery, [url, time, status]);
}

async function monitorsList() {
    const sqlQuery = `
    SELECT * FROM monitorData;
  `;
    const result = await pool.query(sqlQuery);
    return result.rows;
}

async function retrieveUrl(url) {
    const monitor = `
    SELECT url FROM monitorData
    WHERE url = $1
    `
    await pool.query(monitor);
}

async function updateMonitor(status, url) {
 const sqlQuery = `
    UPDATE monitorData
    SET status = $1
    WHERE url = $2
 `;
 await pool.query(sqlQuery, [status,url]);
}


module.exports = { addMonitor, monitorsList, updateMonitor, retrieveUrl };