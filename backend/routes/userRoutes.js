import express from 'express';
import isAuth from '../middlewares/isAuth.js';
import { getCurrentUser, updateAssistant } from '../controllers/userController.js';
import upload from '../middlewares/multer.js';

const userRouter = express.Router();

userRouter.get('/profile',isAuth,getCurrentUser)
userRouter.post('/update',isAuth,upload.single('assistantImage'),updateAssistant)

export default userRouter;