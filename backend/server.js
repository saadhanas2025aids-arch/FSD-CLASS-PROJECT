const express = require("express")
const cors=require("cors")
const {errormiddleware} = require("./middleware/errorhandlingmiddleware")

const dotenv=require("dotenv")
const connectDB = require("./config/db")
dotenv.config()
connectDB()

const userRoutes=require("./routes/userRoutes")
const authRoutes=require("./routes/authRoutes")


const app=express()

app.use(cors())
app.use(express.json())

app.use("/api/users",userRoutes);
app.use("/api/auth",authRoutes)
app.use(errormiddleware)


app.get("/api/get", (req,res)=>{
    res.status(200).json({
        success: true,
        message: "ok success"
    })
})

app.listen(5001,()=>{
    console.log("Server is  running on the port 5001")
    console.log("Success")
})