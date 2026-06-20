import type { NextFunction, Request, Response } from "express";
import jwt, { type JwtPayload } from "jsonwebtoken";
import config from "../config/index.js";



const auth=(...roles:any)=>{
    return async(req: Request, res:Response, next: NextFunction) =>{
        try{

             const token = req.headers.authorization;
             console.log(token);

        if(!token){
              return  res.status(401).json({
                success: false,
                 message: "Unauthorized access!!",
        });
        }

         const decoded = jwt.verify(
        token as string,
        config.secret as string,
      ) as JwtPayload;

  
 

      // console.log(userData);

    

        req.user = decoded; 

        if (roles.length && !roles.includes(decoded.role)) {
  return res.status(403).json({
    success: false,
    message: "Forbidden: You don't have permission",
  });
}

      next();

        }
        catch(error:any){
             next(error);
        }
      
    }
    // next();
};

export default auth;