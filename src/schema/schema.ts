import type { BaseMessage } from "@langchain/core/messages";
import { MessagesZodMeta } from "@langchain/langgraph";
import { withLangGraph } from "@langchain/langgraph/zod";
import type { GuardrailResult, User } from "../types/types.js";
import z from "zod"

export const SafeguardState = z.object({
  messages: withLangGraph(
    z.custom<BaseMessage[]>(),
    MessagesZodMeta),

  user: z.custom<User>().nullable().default(null),
  role: z.enum(['admin', 'member']),
  guardrailCheck: z.custom<GuardrailResult | null>().nullable().default(null),
  prompts: z.custom<BaseMessage[]>()

});

export type GraphState = z.infer<typeof SafeguardState>;