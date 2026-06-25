// import dotenv from "dotenv";
// dotenv.config({ quiet: true });

import express from "express";

import cors from "cors";

import {connectMongo } from './Conifg/Mongodb.connect/db.js'


import { router } from './Command/Router_Post/router.js';

// import { rateLimiter } from "./Utils/RateLimit/Ratelimit.js";
// import { errorMiddleware } from "./Utils/GlobalError/error.js";
// import { corsOptions } from "./Utils/CORS/cors.js";

const app = express();


const corsOptions = {
  origin: "http://localhost:5173",
  credentials: true,
  methods: "GET,POST,PUT,DELETE,PATCH,HEAD",
};



let port =9000
app.use(cors(corsOptions));

// app.use(rateLimiter());

app.use(express.json());

app.use(express.urlencoded({ extended: true }));

app.use(router);

await connectMongo()

app.listen(port,()=>{
   console.log(port)
})

// app.use(errorMiddleware);

// global.isMongoReady = true;
// app.use((req,res,next)=>{

//    if(!global.isMongoReady){

//       return res.status(503).json({
//          message:"Server warming up"
//       });

//    }

//    next();

// });

// export default app;