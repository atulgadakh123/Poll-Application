    const mongoose = require('mongoose');
    const Poll  = require('../models/Admin');

    exports.poll= async(req,res)=>{
        const{question,option}= req.body;
        try{
            if(req.user.role !='admin'){
                
                return res.status(403).json({message:"only admin created poll"});
            }
            if(!option||option.length<2){
                return res.status(403).json({message:"minimum two option required"})
            }
            const vote = new Array(option.length).fill(0);
            
            const poll= new Poll({question,option,vote,created:req.user.id})
           await poll.save();
        }
        catch(err){
            res.status(400).json({Error:err.message});
        }

    }

    exports.getPoll =async(req,res)=>{
        try{
            const poll= await Poll.find().populate("created","name email")
            res.json(poll)
        }
    catch(err){
        res.status(400).json({Error:err.message})
    }
    }
