import type { NextFunction, Request, Response } from "express";




const deleteownerdecider=async(req:Request,res:Response,next:NextFunction)=>{

    try{

          const { role } = req.user as any;


          
      if(role == 'contributor'){
        
              return res.status(403).json({
                   success: false,
                    message: "Only Maintainer can delete",
        });
      }
     

       return next();


      }


    
    catch(error:any){
        next(error);
    }

}

export default deleteownerdecider;