import { z } from "zod";

export const startTestSchema = z.object({
  testSlug: z.string().min(1),
});

export const submitAnswerSchema = z.object({
  sessionId: z.string().min(1),
  questionId: z.string().min(1),
  answerValue: z.union([z.string(), z.number(), z.boolean()]),
  answerText: z.string().optional(),
});

export const calculateResultSchema = z.object({
  sessionId: z.string().min(1),
});
