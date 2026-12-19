import express from "express"
import dotenv from "dotenv"
import proxy from "express-http-proxy"
import cors from "cors"
import cookieParser from "cookie-parser"
import path from "path"
import { fileURLToPath } from "url"

const __dirname = path.dirname(fileURLToPath(import.meta.url))
dotenv.config({ path: path.resolve(__dirname, ".env") })

await import("../shared/redis/redis.js")

const port= process.env.PORT

const app=express()

app.use(cors({
  origin: process.env.FRONTEND_URL,
  credentials: true,
}))
app.use(cookieParser())

app.get("/",(req,res)=>{
  res.json({message:"hello! from gateway"})
})

app.use('/auth',proxy(process.env.AUTH_SERVICE))

app.listen(port,()=>{
  console.log(`gateway started at ${port}`);
})