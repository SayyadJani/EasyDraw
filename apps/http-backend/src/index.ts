import express from "express";
import jwt from "jsonwebtoken";

import { AuthUser } from "./middleware";

import JWT_SECRET from "@repo/backend-common/config"

const app = express();

app.listen(4000);

app.post("/signup",(req,res)=>{

    res.json({
        userId:1234
    })

})

app.post("/signin",(req,res)=>{

    const userId =1;

   const token = jwt.sign({
        userId
    },JWT_SECRET);

    res.json({
        token
    })

})

app.post("/room",AuthUser,(req,res)=>{
   res.json({
    roomId:123
   })
})