import express from "express";
import {handleGenerateNewShortUrl,handleGetanalytic} from "../CONTROLLERS/url.js";
const router = express.Router();
router.post("/",handleGenerateNewShortUrl);
router.get("/analytics/:shortId",handleGetanalytic);
export default router;
    
    