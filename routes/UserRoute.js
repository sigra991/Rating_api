import express  from "express";
import { AddUser, DeleteUser, LoginUser, Userget, userGetId,EditUser } from "../controller/UserCtrl.js";


export const LineUserRoute = express.Router()

LineUserRoute.get("/user",Userget)
LineUserRoute.get("/user/:id",userGetId)
LineUserRoute.delete("/user/:id",DeleteUser)
LineUserRoute.put("/user/:id",EditUser)

//register
LineUserRoute.post("/register",AddUser)
//login 
LineUserRoute.post("/login",LoginUser)
