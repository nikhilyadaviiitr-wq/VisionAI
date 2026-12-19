import "./config/env.js"
import express from "express"
import cookieParser from "cookie-parser"
import connectDb from "./config/db.js"
import router from "./routes/auth.route.js"

const port= process.env.PORT

const app=express()

app.use(express.json());
app.use(cookieParser());
app.use("/",router);

app.get('/',(req,res)=>{
  res.send("Hello from auth!")
})

app.listen(port,()=>{
  console.log(`auth started at ${port}`);
  connectDb()
})