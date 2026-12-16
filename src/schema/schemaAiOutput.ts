import { z } from "zod";
import type { GuardrailResult } from "../types/types.js";


export const MessageSchemaOutputAI = z.object({
  result: z.string().describe('Show the result regarding user promt '),
  guardrailCheck: z.string().describe('Explain about the result'),
  user: z.string().describe('The user name'),
  role: z.string().describe('The role name'),
  
});


export type MessageSchemaOutputAIType = z.infer<typeof MessageSchemaOutputAI>;