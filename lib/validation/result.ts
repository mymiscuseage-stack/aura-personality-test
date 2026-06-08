import { z } from "zod";

export const generateResultSchema = z.object({
  sessionId: z.string().min(1),
});

export const resultPdfSchema = z.object({
  sessionId: z.string().min(1),
});

export const followUpSchema = z.object({
  sessionId: z.string().min(1),
  question: z.string().min(2),
});
