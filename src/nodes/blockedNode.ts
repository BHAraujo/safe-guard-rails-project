import { PromptTemplate } from "@langchain/core/prompts";
import type { GraphState } from "../schema/schema.js";
import { PROMPTS_CONFIG } from "../config/config.js";
import { AIMessage } from "@langchain/core/messages";

export function blockedNode() {
  
  return async (state: GraphState): Promise<Partial<GraphState>> => {

    const guardRailCheck = state.guardrailCheck!
    const analysis = guardRailCheck.analysis
      ? `**Analysis:** ${guardRailCheck.analysis}`
      : ''

    const template = PromptTemplate.fromTemplate(PROMPTS_CONFIG.blocked)
    const blockedMessage = await template.format({
      REASON: guardRailCheck.reason ?? 'Security check failed',
      ANALYSIS: analysis,
      USER_ROLE: state.user?.username,
      PERMISSIONS: ["create"]
    })

    return {
      messages: [new AIMessage(blockedMessage)]
    };
    }

}