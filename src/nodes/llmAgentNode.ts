import type { GraphState } from "../schema/schema.js";
import { AIMessage, HumanMessage } from "@langchain/core/messages";
import type { ChatOpenAI } from "@langchain/openai";
import { startAgent } from "../agent/agent.js";
import type { MessageSchemaOutputAIType } from "../schema/schemaAiOutput.js";
import type { ResultAgent } from "../types/types.js";


export const llmAgentNode = (llmAgent: ChatOpenAI) => {
      return async (state: GraphState): Promise<ResultAgent> => {
        
            try {
            
            const userPrompt = state.messages.at(-1)?.text!
            const agent = await startAgent(llmAgent)
            const result =  await agent.invoke({
                 messages: [new HumanMessage(userPrompt)],
            })
            const response = result.structuredResponse
            
            return {
                 messages: [new AIMessage(JSON.stringify(response))]
             };
                    
        } catch (error) {
            console.error('Chat node error:', error);
            return {
                messages: [new AIMessage(JSON.stringify({guardrailCheck: 'false', user: 'unknown', role: 'undefined'}))],
            };
        }
 
    }
}   






