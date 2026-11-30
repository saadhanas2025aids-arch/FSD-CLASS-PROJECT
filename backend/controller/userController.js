const User = require("../models/user")
const registerUser = async(req,res)=>{
    try{
        const {name,email,password,age}=req.body
        if(!name||!email||!password||!age){
            return res.status(400).json({
                success: false,
                message: "all fields are required"
            })
          
        }
        const existinguser = await User.findOne({email})
        console.log(existinguser)
        if(existinguser){
            return res.status(409).json({
                success: false,
                message: "user already exists",
                data: email
            })

        }
        
        const data=new User({
            name,
            email,
            password,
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
        
        if (user.password !== password) {
            return res.status(401).json({
                success: false,
                message: "Incorrect password"
            });
        }

        
        return res.status(200).json({
            success: true,
            message: "Login successful",
            data: {
                name: user.name,
                email: user.email,
                age: user.age
            }
        });

    } catch (error) {
        console.log(error);
        };
    }


module.exports = {registerUser,loginUser};