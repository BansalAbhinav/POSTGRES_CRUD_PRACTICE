import express from "express";
import cors from "cors"
import dotenv from "dotenv";
import pool from "./config/db.js";
import userRoutes from "./routes/userRoutes.js"
import errorHandling from "./middlewares/errorHandler.js";
import createUserTable from "./data/createUserTable.js";

dotenv.config();
const app = express();
const port = process.env.PORT || 3001;

//Middlewres
app.use(express.json());
app.use(cors());

//Routes
app.use("/api",userRoutes)
app.get("/",(req,res)=>{
    res.send("Server is running fine ");
})
//Error Handling
app.use(errorHandling)

//Create TABLE before statig server
createUserTable();
//Testing postgres DB Connection
app.get('/',async(req,res)=>{
    const result = await pool.query("SELECT current_database()");
    res.send(`The Database Name is: ${result.rows[0].current_database}`)
})

//Server Running
app.listen(port,()=>{
    console.log(`Server is Running at  http:localhost:${port}`)
});