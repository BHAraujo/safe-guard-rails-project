import { createAgent } from "langchain";
import { toolsNode } from "../tools/tools.js";
import { MessageSchemaOutputAI } from "../schema/schemaAiOutput.js";
import type { ChatOpenAI } from "@langchain/openai";


export async function startAgent(llmAgent: ChatOpenAI) {
return  createAgent(
                { model: llmAgent,
                  tools: toolsNode,
                  systemPrompt: "You'are specialist in the weather",
                  responseFormat: MessageSchemaOutputAI
                });
}

