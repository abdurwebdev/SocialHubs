import 'dotenv/config'
import cookieParser from 'cookie-parser';
import express from 'express';
import cors from 'cors'
import helmet from 'helmet';
import compression from 'compression';
import morgan from 'morgan';
import connectToDB from './config/db.js';
import { pinoHttp } from 'pino-http';
import { logger } from './config/logger.js';
import { notFoundMiddleware } from './middlewares/notFound.middleware.js';
import { errorMiddleware } from './middlewares/error.middleware.js';
import { userModel } from './modules/user/user.model.js';
import { success } from 'zod';

const app = express();
app.disable('x-powered-by')
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(cookieParser());
app.use(cors({
  origin:process.env.CLIENT_URL,
  credentials:true
}));
app.use(helmet());
app.use(compression());
app.use(morgan('dev'));
app.use(pinoHttp({
  logger:logger,
  autoLogging:true
}));

connectToDB();


app.get('/health',(req,res)=>{
  res.status(200).json({
    success:true,
    message:"Server is healthy"
  })
})

app.post('/api/create-user',async (req,res)=>{
    const {fullName,userName,email,password,bio,profilePicture} = req.body;

    const createdUser = await userModel.create({
      fullName,
      userName,
      email,
      password,
      bio,
      profilePicture
    });

    res.status(201).json({
      success:true,
      message:"User created"
    })

})

app.use(notFoundMiddleware);
app.use(errorMiddleware);

export default app;