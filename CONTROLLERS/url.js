 import {nanoid} from "nanoid";
import shortId from "shortid";
import Url from"../MODELS/URL.js";
import { timeStamp } from "node:console";

async function handleGenerateNewShortUrl(req,res){
    const body = req.body;
    if(!body.url){
        return res.status(400).json({error :"no url"})
    }
    const shortID =shortId(8);
    await Url.create({
        shortId: shortID,
        redirectUrl:body.url,
        visithistory: [],
        createdBy:req.user._id
    });
    res.render("home",{id :shortID});
};
async function handleGetanalytic(req,res){
    const shortId = req.params.shortId;
    const result = await Url.findOne({shortId});
    res.json({totalclicked:result.visithistory.length,
        analystics:result.visithistory});
};
export {handleGenerateNewShortUrl,handleGetanalytic};

