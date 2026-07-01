import {z} from 'zod'
import { logger } from './logger.js';
const envSchema = z.object({
  PORT:z.coerce.number().default(3000),
  NODE_ENV:z.enum(["development","production","test"]).default("development"),
  MONGO_URI:z.string().min(1,"MONGO URI is required."),
  CLIENT_URL:z.string().url("CLIENT URL must be a valid URL."),
  JWT_ACCESS_SECRET:z.string().min(64,"JWT_ACCESS_SECRET must be 64 characters long."),
  JWT_REFRESH_SECRET:z.string().min(64,"JWT_REFRESH_SECRET must be 64 characters long.")
})

const parsed = envSchema.safeParse(process.env);

if(!parsed.success){
  logger.error(parsed.error.format());
  process.exit(1);
}

export default parsed.data;