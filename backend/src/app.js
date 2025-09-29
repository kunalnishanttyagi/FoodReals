// this is used to create server.

import express from "express";
import cookieParser from "cookie-parser";

import authRoutes from "./routes/auth.routes.js";
import foodRoutes from "./routes/food.routes.js";
import foodPartnerRoutes from "./routes/foodpartner.route.js";
const app=express();
import cors from "cors";
app.use(cors({
  origin: "http://localhost:3000", // frontend URL
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true
}));

// use middleware here to avoid repeating code in every route

// to parse json data coming from post request
app.use(express.json());
// for parsing cookies from request
app.use(cookieParser());
// first print yes if a backend request is coming
app.use((req, res, next) => {
  console.log("Request received");
  next();
});
app.use((req,res,next)=>{
   console.log("Request received in backend");
   next();
});
app.use('/api/auth',authRoutes);
app.use('/api/food',foodRoutes);
app.use('/api/foodpartner',foodPartnerRoutes);
app.get('/',(req,res)=>{
    res.send("Hello World");
})


export default app;