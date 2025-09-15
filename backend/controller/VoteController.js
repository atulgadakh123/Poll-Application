const mongoose  = require('mongoose');
  const Poll  = require('../models/Admin');
exports.vote = async(req,res) =>{
    try{
          if(req.user.role !== 'user'){
        return res.status(201).json({message:"only user take voting"})

    }
        const{pollId,optionIndex} = req.body;
        const poll = await Poll.findById(pollId);
          if(!poll){
            return res.status(400).json({message:'poll is not found'})
          }
          //option is correct or not correct

          if(optionIndex<0 ||optionIndex >= poll.option.length){
            return res.status(400).json({message:"invalid option"});
          }

          //increse voting count
           poll.option[index].value += 1;
           await poll.save();
           
           res.json({message:"vote is saved"})

    }catch(err){
        res.status(400).json({Error:err.message})
    }
  }