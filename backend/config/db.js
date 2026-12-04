const mongoose = require("mongoose")

const connectDB = async()=>{
    await mongoose.connect(process.env.MONGO_URI)

    console.log("MongoDB Connected")
    console.log("Database Name:", mongoose.connection.name)
    console.log("MongoDB Host:", mongoose.connection.host)
}

module.exports=connectDB