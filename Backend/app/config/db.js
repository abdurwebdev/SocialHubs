import mongoose from "mongoose"
import { logger } from "./logger.js"
import env from './env.js';
const connectToDB = () =>{
  try {
    mongoose.connect(env.MONGO_URI).then(()=>{
      logger.info("Connected To MongoDB.")
    })
  } catch (error) {
    logger.error("Server error!")
    process.exit(1);
  }
}

export default connectToDB;