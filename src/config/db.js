import pkg from 'pg';
import dotenv from "dotenv"
const {Pool} = pkg;;
dotenv.config();

const pool = new Pool({
    user:process.env.DB_USER,
    host:process.env.DB_HOST,
    database:process.env.DB_DATABASE,
    password:process.env.DB_PASSWORD,
    port:process.env.DB_DBPORT,
})

// pool.on('connect',()=>{
//     console.log("Connection pool Established with Ddatabase");
    
// })
pool.connect()
  .then(client => {
    return client.query('SELECT NOW()')
      .then(res => {
        console.log("PostgreSQL Connected Successfully:", res.rows[0]);
        client.release();
      })
      .catch(err => {
        console.error("PostgreSQL Connection Test Failed:", err.message);
        client.release();
      });
  })
  .catch(err => {
    console.error("Pool Connection Failed:", err.message);
  });

export default pool;