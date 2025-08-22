import express from 'express';
import { createUser, loginUser } from '../controllers/userController.js';
import user from '../models/user.js';

const userRouter = express.Router();

userRouter.post("/",createUser)
userRouter.post("/login",loginUser)


export default userRouter;