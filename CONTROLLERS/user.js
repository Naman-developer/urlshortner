import user from "../MODELS/user.js";
import { setuser,getuser } from "../services/auth.js";
import { v4 as uuidv4 } from 'uuid';    
async function handleusersingup(req,res){
    const {name,email,password}=req.body;
    await user.create({
        name,
        email,
        password,
    });
    return res.redirect("/");
}

async function handleuserlogin(req,res){
    const {email,password}=req.body;
   const User =await user.findOne({email,password});
   if (!User){
    return res.render("login",{
        error:"invalid username or password",
    });
   }
   const token = setuser(User);
   res.cookie("uid",token);
    return res.redirect("/");
}
export  {handleusersingup,handleuserlogin};