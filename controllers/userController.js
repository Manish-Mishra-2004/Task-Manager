import userModel from "../models/userModel.js";
import bcrypt from 'bcryptjs'
import JWT from "jsonwebtoken";


export const registerController = async (req, res) => {
    try {
        const {username, email, password} = req.body;

        // validation
        if(!username || !email || !password){
            return res.status(400).send({
                success:false,
                message:"Please Provide all fields"
            })
        }

        // check existing user
        const existingUser = await userModel.findOne({email})
        if(existingUser){
            return res.status(409).send({
                success:false,
                message:"User already exist"
            })
        }

        const salt = await bcrypt.genSalt(10)
        const hashedPassword = await bcrypt.hash(password, salt)
        
        // save user
        const newUser = new userModel({username, email, password: hashedPassword})
        await newUser.save()

        res.status(201).send({
            success:true,
            message: "User Register Successfully"
        })
    } catch (error) {
        console.log(error)
        res.status(500).send({
            success:false,
            message:'Register API',
            error
        })
    }
}

export const loginController = async (req,res) => {
    try {
        const {email, password} = req.body;

        // validation
        if(!email || !password){
            return res.status(400).send({
                success:false,
                message:"Please Provide all fields"
            })
        }
        
        // find user
        const user = await userModel.findOne({email})

        // validation 
        if(!user){
            return res.status(404).send({
                success:false,
                message:'Invalid Email or Password'
            })
        }

        // match password
        const isMatch = await bcrypt.compare(password, user.password)
        if(!isMatch){
            return res.status(401).send({
                success:false,
                message:'Invalid Credentials'
            })
        }

        // token
        const token = JWT.sign({id:user._id},process.env.JWT_SECRET, {expiresIn: "1d"})
        // agar user mil gya 
        res.status(200).send({
            success:true,
            message:'Login Successfully',
            token,
            user:{
                id: user._id,
                email: user.email,
                username: user.username
            }
        })
    } catch (error) {
        console.log(error)
        return res.status(500).send({
            success:false,
            message:'Login API',
            error
        })
    }
}