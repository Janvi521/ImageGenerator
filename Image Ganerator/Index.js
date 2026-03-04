import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import bodyParser from "body-parser";
import cors from "cors";


import connectDB from "./DB/Db.config.js";
import userRoute from "./routes/UserRoute.js"


dotenv.config();
const app = express();
connectDB();

app.use(bodyParser.json());
app.use(cors());
app.use(express.urlencoded({extended:true}))


app.use("/api",userRoute);
        
    
app.listen(process.env.PORT,()=>{
     console.log("Server started");
})


