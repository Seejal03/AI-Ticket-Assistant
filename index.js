import express from "express"
import mongoose from "mongoose"
import cors from "cors"
const port=process.env.port
const app=express()
app.use(cors())
app.use(express.json())

mongoose
    .connect(process.env.MONGO_URI)
    .then(()=>{
        console.log("MongoDB connection success");
        app.listen(port,()=> console.log("Server started"))
    })
    .catch((err)=>console.error("MongoDB ERROR",err))