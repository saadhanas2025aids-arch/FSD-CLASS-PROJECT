const user = require("../models/user")
const User = require("../models/user")
const bcrypt=require("bcrypt")
const jwt = require("jsonwebtoken")
const registerUser = async(req,res)=>{
    try{
        const {name,email,password,age}=req.body

       {/* if(!name||!email||!password||!age){
            return res.status(400).json({
                success: false,
                message: "all fields are required"
            })
          
        }*/}
       
        const existinguser = await User.findOne({email})
        console.log(existinguser)
        if(existinguser){
            return res.status(409).json({
                success: false,
                message: "user already exists",
                data: email
            })

        }
        const hasedpassword=await bcrypt.hash(password,5)
        const data=new User({
            name,
            email,
            password: hasedpassword,
            age
        })
        console.log(data)
        await data.save()
        res.status(200).json({
            success: true,
            message: "Data stored successfully",
            data:data
        })
    }catch(error){
        if (error.message === "ValidationError") {
        return res.status(400).json({
        success: false,
        message: "Validation Error",
        data: error.message
    })
  }

       if (error.code === 11000) {
        return res.status(409).json({
        success: false,
        message: "Email already exists"
    })
}



        res.status(500).json({
            success: false,
            message: "Registration failed",
            data: error
        })
    }
    
}



const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        console.log("Login Request:", email);

        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            });
        }

        const userdata = await User.findOne({ email });

        console.log("Found User:", userdata);

        if (!userdata) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }
        const validpassword=await bcrypt.compare(
            password,userdata.password
        )
        if (!validpassword) {
            return res.status(400).json({
                success: false,
                message: "Incorrect password"
            });
        }
        
        const token=jwt.sign(
            {
                id: userdata._id,
                role: "user"
            },
            process.env.JWT_SECRET,{
                expiresIn: process.env.JWT_EXPIRES
            }
        )
        console.log(token)

        return res.status(200).json({
            success: true,
            message: "Login successful",
            token: token,
            data: {
                name: userdata.name,
                email: userdata.email,
                age: userdata.age
            }
        });

    } catch (error) {
        console.log("Login Error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Login failed",
            data: error.message
        });
    }
}

const getusers = async(req,res)=>{
    try{
        const users=await user.find().select("-password")
        res.status(200).json({
            success: true,
            message: "data fetched",
            data: users
        })
    }catch(error){
        res.status(500).json({
            success: false,
            message: error.message
        })
    }
}
module.exports = { registerUser, loginUser, getusers }