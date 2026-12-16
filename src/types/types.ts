import type { BaseMessage } from "@langchain/core/messages";
import type { MessageSchemaOutputAIType } from "../schema/schemaAiOutput.js";

export type User = {
  username: string;
  role: 'admin' | 'member';
  // permissions: string[];
  // displayName: string;
};

export type GuardrailResult = {
    safe: boolean;
    reason?: string;
    score?: number;
    analysis?: string;
};


export type ResultAgent = {
  messages: BaseMessage[];
};