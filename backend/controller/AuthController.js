const mongoose =require('mongoose');
const bcrypt = require('bcryptjs');
const jwt = require ('jsonwebtoken');
const User =require('../models/User')

//register

exports.register = async(req,res)=>{
    const{name,email,password,role}=req.body;
    try{
        //check the email is allready is entered
         const user = await User.findOne({email});
         if(user){
            return res.status(400).json({message:'email is allready registered'})
              
         }
      

         //hashed password
         const hash = await bcrypt.hash(password,10);
          const newUser  = new User({name,email,password:hash,role});
              
                await newUser.save();
            res.status(201).json({message:"User registd sucessfuly"})
                
    }
    catch(err){
        res.status(500).json({Error:err.message});
    }
}

exports.login=async(req,res)=>{
    const{email,password} = req.body;
    try{
        const user = await User.findOne({email})
        if(!user){
            return res.status(400).json({message:"email is not found"});
        }
        
       //password check
         const valid = await bcrypt.compare(password,user.password)
        if(!valid){
            return  res.status(401).json({message:'password not match'})
        }
            //created token
          const token  = jwt.sign
          ({id:user.id ,email:user.email, role:user.role},
            process.env.JWT,
            {expiresIn:"7d"});
          res.status(200).json({
  message: "Login successful",
  token: token,
  user: {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role
  }
});


        
    }
    catch(err){
        res.status(500).json({Error:err.message})
    }
}