const express = require("express")
const cors=require("cors")

const dotenv=require("dotenv")
const connectDB = require("./config/db")
dotenv.config()
connectDB()

const userRoutes=require("./routes/userRoutes")

const app=express()

app.use(cors())
app.use(express.json())

app.use("/api/users",userRoutes);



app.get("/api/get", (req,res)=>{
    res.status(200).json({
        success: true,
        meassage: "ok success"
    })
})

app.listen(5001,()=>{
    console.log("Server is  running on the port 5001")
    console.log("Success")
})