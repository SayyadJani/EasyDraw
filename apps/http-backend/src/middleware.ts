import { NextFunction , Request, Response} from "express";
import jwt from "jsonwebtoken";
import { JWT_SECRET } from "@repo/backend-common/config";

export function AuthUser(req:Request,res:Response,next:NextFunction){


    const token = req.headers["authorization"] ?? "";

    const decoded = jwt.verify(token,JWT_SECRET);

   if(decoded){
    // @ts-ignore  fix this .....???
     req.userId = decoded.userId;
     next();
   }else{
    res.status(400).json({
        message:"UnAuthorized user"
    })
   }


}