import express from 'express';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import authRouter from './routes/authRoutes.js';
import cookieParser from 'cookie-parser';
import cors from 'cors';
dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;
app.use(express.json());
app.use(cookieParser());
app.use(cors())
app.get('/', (req, res) => {
  res.send('Hello, World!');
});

app.use("/api/auth",authRouter)
app.listen(PORT, () => {
  connectDB()
  console.log(`Server is running on port ${PORT}`);
});