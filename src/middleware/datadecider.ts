import type { NextFunction, Request, Response } from "express";
import { pool } from "../db/index.js";



const datadecider=async(req:Request,res:Response,next:NextFunction)=>{

    try{

          const { role, id: userId } = req.user as any;

        const issueId = req.params.id;
        
        const result = await pool.query(`
             Select * from issues where id=$1
            `,[issueId]);

          if (result.rows.length==0) {
              return res.status(404).json({
              success: false,
              message: "Issue not found!",
             });
    }

      const issue = result.rows[0];

      if(role=='maintainer'){
        req.issue= issue;
        return next();
      }

      if(role == 'contributor'){
        if(issue.reporter_id!== userId){
              return res.status(403).json({
                   success: false,
                    message: "You can only update your own issues",
        });
      }
        }

       req.issue = issue;

       return next();








      }






    
    catch(error:any){
        next(error);
    }

}

export default datadecider;