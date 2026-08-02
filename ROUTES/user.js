import express from "express";
import {handleusersingup,handleuserlogin} from "../CONTROLLERS/user.js";
const router = express.Router();
router.post("/",handleusersingup);
router.post("/login",handleuserlogin);
export default router;

