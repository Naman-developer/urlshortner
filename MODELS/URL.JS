import mongoose from "mongoose";
import { timeStamp } from "node:console";
import { type } from "node:os";
const urlSchema = new mongoose.Schema({
    shortId:{
        type:String,
        required:true,
        unique:true
    },
    redirectUrl:{
        type:String,
        required:true,
    },
    visithistory:[{timeStamp:{type:Number}}],
    createdBy:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"user",
        required:true,
    },
},{timestamps:true});
const Url =mongoose.model("url" , urlSchema);
export default Url;
