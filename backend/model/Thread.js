import mongoose from "mongoose";

const msg=new mongoose.Schema({
    role:{
        type:String,
        enum:["user","assistant"],
        required:true
    },
    content:{
        type:String,
        required:true
    },
    timeStamped:{
        type:Date,
        default:Date.now
    }
});
const ThreadSchema=new mongoose.Schema({
    threadid:{
        type:String,
        required:true,
        unique:true
    },
    title:{
        type:String,
        
        default:"new chat"
    },
    message:[msg],
    createdAt:{
        type:Date,
        default:Date.now
    },
    updatedAt:{
        type:Date,
        default:Date.now
    }
});
export default mongoose.model("thread",ThreadSchema);