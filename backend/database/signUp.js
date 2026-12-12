const pool = require('./db');
const bcrypt = require('bcrypt');

async function signUpUserCol() {
    const sqlQuery = `
    CREATE TABLE IF NOT EXISTS userData(
      id SERIAL PRIMARY KEY,
      username TEXT UNIQUE NOT NULL,
      email TEXT UNIQUE NOT NULL,
        CHECK (
        email ~ '^[^@[:space:]]+@[^@[:space:]]+\.[^@[:space:]]+$'
        ),
      password TEXT NOT NULL,
       CHECK (char_length(password) >= 8)
    )`;
    await pool.query(sqlQuery);
}

async function addUser(username, email, password) {
    const hashedPass = await bcrypt.hash(password, 10);
    const sqlQuery = `
    INSERT INTO userdata(username, email, password)
    VALUES($1, $2, $3)
    `;
    await pool.query(sqlQuery, [
        username,
        email,
        hashedPass
    ]);
}

module.exports = { addUser, signUpUserCol };