import mongoose from "mongoose";
async function connectMongoDb(url){
    return  mongoose.connect(url);
    console.log("mongodb connected");
};
export default connectMongoDb;