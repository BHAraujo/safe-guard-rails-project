import type { GraphState } from "../schema/schema.js";

export function routeAfterGuardrails(state: GraphState): 'llmAgentNode' |'blockedNode' {

  
  if (state.guardrailCheck?.safe) {
    return 'llmAgentNode';
  }

  return 'blockedNode';
}