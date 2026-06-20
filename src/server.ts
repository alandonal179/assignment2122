// import express, { type Request, type Response } from "express"
// const app = express()
const port = 5000



import app from "./app.js";
import config from "./config/index.js";
import { initDB } from "./db/index.js";

// app.use(express.json());

// app.get('/', (req: Request, res: Response) => {
//   res.send('Hello World!')
// })

// app.post("/users",async(req:Request,res:Response)=>{
//     console.log(req.body);
// })

// app.listen(port, () => {
//   console.log(`Example app listening on port ${port}`)
// })


const main=()=>{
     initDB();
    app.listen(config.port, () => {
  console.log(`Example app listening on port ${config.port}`)
});

};

main();
