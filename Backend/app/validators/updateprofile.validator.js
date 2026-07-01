import { z } from "zod";

export const updateProfileSchema = z.object({
 userName:z.string().trim().min(5,"username must be atleast 5 characters long.").regex(
       /^[a-zA-Z0-9_]+$/,
       "Username can only contain letters, numbers, and underscores."
     ),
   email:z.string().trim().email("Invalid email address."),
  bio: z
    .string()
    .trim()
    .max(150)
    .optional(),
});