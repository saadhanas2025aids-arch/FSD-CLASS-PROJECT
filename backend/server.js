require("dns").setServers(["8.8.8.8", "8.8.4.4"]);
const express = require("express")
const cors=require("cors")
const {errormiddleware} = require("./middleware/errorhandlingmiddleware")
const limiter = require("./middleware/ratelimitmiddleware");
const dotenv=require("dotenv")
const connectDB = require("./config/db")
const taskRoutes = require("./routes/taskRoutes");
const teamRoutes = require("./routes/teamRoutes");
dotenv.config()
connectDB()

const userRoutes=require("./routes/userRoutes")
const authRoutes=require("./routes/authRoutes")
const projectRoutes = require("./routes/projectRoutes");


const app=express()
app.set("trust proxy",1);

const allowedorigins=[
    "http://localhost:5173",
    "https://fsd-class-project-imn6.vercel.app"
]

const corsOptions = {
    origin: function(origin, callback){
        if(!origin){
            return callback(null,true)
        }
        if(allowedorigins.includes(origin)){
            callback(null,true);
        }else{
            callback(new Error("Not allowed by CORS"))
        }
    },
    methods: ["GET","POST","PUT","DELETE","PATCH"],
    allowedHeader: ["content-type","Authorization"]
}
app.use(cors(corsOptions))
app.use(express.json())


app.use(limiter);
app.use("/api/users",limiter,userRoutes);
app.use("/api/auth",limiter,authRoutes)
app.use("/api/tasks",limiter, taskRoutes);
app.use("/api/projects", limiter, projectRoutes);
app.use("/api/teams", limiter,teamRoutes);
app.use(errormiddleware)

app.get("/api/get", (req,res)=>{
    res.status(200).json({
        success: true,
        message: "ok success"
    })
})

app.listen(5001,"0.0.0.0",()=>{
    console.log("Server is  running on the port 5001")
    console.log("Success")
})