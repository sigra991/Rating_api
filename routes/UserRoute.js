import express  from "express";
import { AddUser, LoginUser, Userget } from "../controller/UserCtrl.js";


export const LineUserRoute = express.Router()


LineUserRoute.get("/user",Userget)
//register
LineUserRoute.post("/register",AddUser)
//login 
LineUserRoute.post("/login",LoginUser)