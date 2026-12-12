const pool = require('./db');

async function sessionInformation(username) {
       const count = await pool.query (
       "SELECT id, username FROM userdata WHERE username = $1",
       [username]
       ) 

       if(count.rowCount != 1) return false;
       return count.rows[0].id;

}

module.exports = {sessionInformation};