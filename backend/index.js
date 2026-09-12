import express from 'express';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import authRouter from './routes/authRoutes.js';
import userRouter from './routes/userRoutes.js';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import scheduleAwake from './utils/keepAlive.js'
dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;
app.use(express.json());
app.use(cookieParser());
app.use(cors({
  origin: true,
  credentials: true
}))
app.get('/', (req, res) => {
  res.send('Hello, World!');
});

app.use("/api/auth",authRouter)
app.use("/api/user",userRouter)

app.listen(PORT, () => {
  connectDB()
  scheduleAwake()
  console.log(`Server is running on port ${PORT}`);

});



