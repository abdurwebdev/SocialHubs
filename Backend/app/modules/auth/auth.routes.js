import express from 'express';
import { registerSchema } from '../../validators/register.validator.js';
import { getCurrentUser, login, logout, refreshToken, register } from './auth.controller.js';
import { loginSchema } from '../../validators/login.validator.js';

const authRouter = express.Router();

router.post("/register",registerSchema,register);
router.post("/login",loginSchema,login);
router.post("/logout",logout);
router.get("/me",getCurrentUser);
router.post("/refresh-token",refreshToken);

export default authRouter;