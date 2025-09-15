const mongoose  = require('mongoose');

const adminSchema = new mongoose.Schema({
      question:{type:String,required:true},
      option:[{
             text:{type:String,required:true},
             value:{type:Number,default:0}
      }],
      created:{type:mongoose.Schema.Types.ObjectId,ref:"User"},
      status:{
          type:String,enum:["open","close"],
          default:"open"
      }
},
{timestamps:true})

module.exports = mongoose.model("Admin",adminSchema);