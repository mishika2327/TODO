const mongoose=require("mongoose");
const todoSchema= new mongoose.Schema({
    task:{
        type:String,
        required:true,
        trim:true
    },
    status:{
        type:Boolean,
        default:false
    }
},{
    timestamps:true
})

const Todo=mongoose.model("Todo",todoSchema);  // for creating collection and storing in Todo variable
module.exports=Todo;