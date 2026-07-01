import * as z from 'zod';

export const registerSchema = z.object({
  userName:z.string().trim().min(5,"username must be atleast 5 characters long.").regex(
       /^[a-zA-Z0-9_]+$/,
       "Username can only contain letters, numbers, and underscores."
     ),
   email:z.string().trim().email("Invalid email address."),
   password:z.string()
     .min(8, "Password must be at least 8 characters.")
     .max(50)
     .regex(/[A-Z]/, "Password must contain one uppercase letter.")
     .regex(/[a-z]/, "Password must contain one lowercase letter.")
     .regex(/[0-9]/, "Password must contain one number.")
     .regex(
       /[!@#$%^&*(),.?":{}|<>]/,
       "Password must contain one special character."
     ),
})

