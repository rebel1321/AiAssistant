import express from 'express';
import isAuth from '../middlewares/isAuth.js';
import { askToAssistant, getCurrentUser, updateAssistant } from '../controllers/userController.js';
import upload from '../middlewares/multer.js';

const userRouter = express.Router();

userRouter.get('/profile',isAuth,getCurrentUser)
userRouter.post('/update',isAuth,upload.single('assistantImage'),updateAssistant)
userRouter.post('/asktoassistant',isAuth,askToAssistant)

export default userRouter;