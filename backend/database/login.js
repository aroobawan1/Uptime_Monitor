const pool = require('./db');
const bcrypt = require('bcrypt');


async function userLogin(username, password){
     const count = await pool.query(
       "SELECT username, password FROM userdata WHERE username = $1",
       [username]
     );
     if(count.rowCount != 1) return false; 

     const storedHash = count.rows[0].password;
     return await bcrypt.compare(password,storedHash);
     }

module.exports = {userLogin};