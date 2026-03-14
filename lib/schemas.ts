import { z } from "zod";

export const languageSchema = z.enum([
  "Spanish",
  "French",
  "Japanese",
  "German",
  "Italian",
  "Portuguese",
  "Korean",
  "Chinese",
  "Russian",
  "Arabic",
]);

export const messageSchema = z.object({
  text: z
    .string()
    .min(1, "Message can't be empty")
    .max(500, "Message is too long")
    .trim(),
  language: languageSchema,
});

export const userSchema = z.object({
  id: z.string(),
  name: z.string().min(2, "Name too short").max(50, "Name too long"),
  role: z.enum(["student", "teacher"]),
  avatar: z.string(),
  language: languageSchema,
});

export type MessageFormValues = z.infer<typeof messageSchema>;
export type UserFormValues = z.infer<typeof userSchema>;
