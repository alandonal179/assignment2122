import bcrypt from "bcryptjs";
import { pool } from "../../db/index.js";

import jwt from "jsonwebtoken"
import config from "../../config/index.js";




const loginUserIntoDB=async(payload:any)=>{

   const {email,password} = payload;

   const userData = await pool.query(
    `
       SELECT * FROM users WHERE email=$1
    `,
     [email],
   );

   if(userData.rows.length==0){
    throw new Error("Invalid credentials");
   }

   const user = userData.rows[0];

   const matchPassword = await bcrypt.compare(password,user.password);

   console.log(user);



   if(!matchPassword){
    throw new Error("Invalid credentials");
   }

   //generate token

   const jwtpayload ={

      id: user.id,
      name:user.name,
      email:user.email,
      role:user.role,



   }

     const accessToken = jwt.sign(jwtpayload, config.secret as string, {
    expiresIn: "1d",
  });

  return {
  token: accessToken,
  user: {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    created_at: user.created_at,
    updated_at: user.updated_at,
  },
};


}

export const authService = {
  loginUserIntoDB

};