import express, { urlencoded } from "express";
import mongoose from "mongoose";
import connectMongoDb from "./connection.js";
import { error, timeStamp } from "node:console";
import Url from "./MODELS/URL.js";
import { v4 as uuidv4 } from 'uuid';
import {restrict,checkauth} from "./middleware/auth.js";
import cookieParser from "cookie-parser";
//routees imoprting
import router from "./ROUTES/url.js";
import staticRouter from "./ROUTES/staticRouter.js"
import userrouter from "./ROUTES/user.js";
//ejs path resolver
import path from "path";
import { url } from "node:inspector";

const app =express();
const PORT=7000;
//mnogo connecting
connectMongoDb("mongodb://127.0.0.1:27017/urlproject")
.then(()=>{
    console.log("mongodb connected");
})
.catch(()=>{
    console.log(`error${error}`);
});
//ejs
app.set("view engine","ejs");
app.set("views",path.resolve("./views"));
//middleware
app.use(express.urlencoded({extended:true}));
app.use(express.json());
app.use(cookieParser());
//routes
app.get("/test",async(req,res)=>{
   const allUrls = await Url.find({
    createdBy: req.user._id,
});
    res.render("home",{urls: allUrls, })
});
app.use("/user",userrouter);
app.use("/url",restrict, router);
app.use("/", checkauth, staticRouter);
app.get("/url/:shortId",async (req,res)=>{
    const shortId=req.params.shortId;
    const entry=await Url.findOneAndUpdate({shortId},{
        $push:{
            visithistory:{
                timeStamp:Date.now()
            }
        }
    });
    res.redirect(entry.redirectUrl);
})

app.listen(PORT,()=>{
    console.log(`server is listening at${PORT}`);
});
