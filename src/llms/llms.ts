import { ChatOpenAI } from "@langchain/openai"
import { LLM_CONFIG } from "../config/config.js"
import { ToolNode, toolsCondition } from "@langchain/langgraph/prebuilt";


export let llmSafeGuardRails = new ChatOpenAI({
  apiKey: LLM_CONFIG.openRouterApiKey,
  model: LLM_CONFIG.llmSafeGuardRails,
  temperature: 0,
  configuration: {
                baseURL: 'https://openrouter.ai/api/v1',
                defaultHeaders: {
                    'HTTP-Referer': "",
                    'X-Title': "Guard Rails",
                },
            },
})


export let llmAgent = new ChatOpenAI({
  apiKey: LLM_CONFIG.openRouterApiKey,
  model: LLM_CONFIG.llmAgent,
  temperature: 0,
  configuration: {
                baseURL: 'https://openrouter.ai/api/v1',
                defaultHeaders: {
                    'HTTP-Referer': "",
                    'X-Title': "Guard Rails",
                },
            },
})