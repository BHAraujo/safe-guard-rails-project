import { PromptTemplate } from "@langchain/core/prompts"
import type { GraphState } from "../schema/schema.js"
import { HumanMessage, SystemMessage, type BaseMessage } from "@langchain/core/messages"
import { PROMPTS_CONFIG, USER_AND_ROLE_CONFIG } from "../config/config.js"


export const createSystemAndUserPromptNode = () => {
    return async (state: GraphState) => {
            
        try {

            const userPrompt = state.messages.at(-1)?.text! // Pegar a mensagem do usuarip
            const systemPromptTemplate = PromptTemplate.fromTemplate(PROMPTS_CONFIG.system); // System prompt
            const userPromptTemplate = PromptTemplate.fromTemplate(PROMPTS_CONFIG.user);     // User prompt
        
            const userPromptFormatted = await userPromptTemplate.format({
                USER_INPUT: userPrompt,
                USER_NAME: USER_AND_ROLE_CONFIG.user.username,
                USER_ROLE: USER_AND_ROLE_CONFIG.user.role,
            });

            const systemPromptFormatted = await systemPromptTemplate.format({
                USER_NAME: USER_AND_ROLE_CONFIG.user.username,
                USER_ROLE: USER_AND_ROLE_CONFIG.user.role,
            });
            
            const systemAndUserPrompts: BaseMessage[] = [
                new SystemMessage(systemPromptFormatted),
                new HumanMessage(userPromptFormatted),
            ];
            
            
            return {...state, prompts: systemAndUserPrompts, user: {username: USER_AND_ROLE_CONFIG.user.username, role: USER_AND_ROLE_CONFIG.user.role}} 
            
        } catch (error) {
            console.error('Guardrails check failed:', error);

            return {...state,
                guardrailCheck: {
                    reason: 'Guardrails service unavailable - request blocked for safety',
                    safe: false,
                },
                user: 'Test'
            };
        }
    }
}