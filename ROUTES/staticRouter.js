import express from "express";
import URL from "../MODELS/URL.js"
const router=express.Router();
router.get("/",async(req,res)=>{
   if(!req.user){
    return res.redirect("/login");
   }
   const allurls = await URL.find({createdBy:req.user._id});
    return res.render("home",{
        url :allurls
    });
});
router.get("/singup",(req,res)=>{
    res.render("singup");
});
router.get("/login",(req,res)=>{
    res.render("login");
});
export default router;
