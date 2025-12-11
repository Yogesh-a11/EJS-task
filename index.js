import express from 'express';
import cookieParser from 'cookie-parser';
import dotenv from 'dotenv';
import path from 'path';
import authRoutes from './Routes/authRoutes.js';
import jobRoutes from './routes/jobRoutes.js';
import { connectDB } from './config/db.js';

dotenv.config();
const app = express();
connectDB();

app.set('view engine', 'ejs');
app.set('views', path.join(process.cwd(), 'views'));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(express.static('public'));

app.use('/auth', authRoutes);
app.use('/job', jobRoutes); 

app.listen(5000, () => console.log('Server running on 5000'));
