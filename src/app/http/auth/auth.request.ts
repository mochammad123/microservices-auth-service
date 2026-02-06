import { z } from "zod";

export const registerSchema = z.object({
  username: z.string().min(3).max(20),
  password: z.string().min(3, "Password must be at least 3 characters long"),
  name: z.string().min(1).max(255),
});

export const loginSchema = z.object({
  username: z.string().min(3).max(20),
  password: z.string().min(3, "Password must be at least 3 characters long"),
});

export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
