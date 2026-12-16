import type { BaseMessage } from "@langchain/core/messages";
import type { GraphState } from "../schema/schema.js";
import { llmSafeGuardRails } from "../llms/llms.js";
import type { ChatOpenAI, OpenAI } from "@langchain/openai";



export function llmSafeGuardNode(llmSafeGuardRails: ChatOpenAI) {  
    return async (state: GraphState):Promise <Partial<GraphState>> => {

    const response = await llmSafeGuardRails.invoke( state.prompts );

    
    if(response.text.startsWith("SAFE")) {
        return {guardrailCheck: {safe: true, analysis: response.text.trim()}}
    } 
    
    return {
        guardrailCheck: {
                            safe: false,
                            reason: 'Prompt Injection detected by safeguard model',
                            analysis: response.text.trim(),
                            
                        }
                    }
    }   
}

