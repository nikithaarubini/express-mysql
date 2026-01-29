import { createUserController,getUsersController,updateUserPasswordController,deleteUserModelController} from "../Controller/userController.js";
import express from "express"
const userRoute = express.Router(); // post get put delete
userRoute.post("/signup", createUserController);
userRoute.get("/getusers", getUsersController);
userRoute.put("/updatepass/:id",updateUserPasswordController)
userRoute.delete("/deleteuser/:id",deleteUserModelController)
export default userRoute
