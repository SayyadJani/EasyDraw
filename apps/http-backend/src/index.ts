import express from "express";
import jwt from "jsonwebtoken";
import { AuthUser } from "./middleware";
import {JWT_SECRET} from "@repo/backend-common/config"
import { createRoomSchema ,createUserSchema,signinSchema } from "@repo/common/types";


const app = express();

app.listen(4000);

app.post("/signup",(req,res)=>{

    const data = createUserSchema.safeParse(req.body);

    if(!data.success){
        res.send({
            message:"incorrect inputs",
        })
        return ;
    }

    res.json({
        userId:1234
    })

})

app.post("/signin",(req,res)=>{
    const data = signinSchema.safeParse(req.body);

    if(!data.success){
        res.json({
            message:"incorrect inputs"
        })
        return ;
    }

    const userId =1;

   const token = jwt.sign({
        userId
    },JWT_SECRET);

    res.json({
        token
    })

})

app.post("/room",AuthUser,(req,res)=>{
    const data = createRoomSchema.safeParse(req.body);
    if(!data.success){
        res.json({
            message:"incorrect inputs"
        })
        return ;
    }

   res.json({
    roomId:123
   })
})