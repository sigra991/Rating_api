import express from "express"
import prisma from "./config/prisma.js";
import { LineUserRoute } from "./routes/UserRoute.js";

const app =express()
app.use(express.json())


app.use("/api",LineUserRoute)

app.listen(process.env.PORT||5000,()=>{
    console.log(`server run`);    
})