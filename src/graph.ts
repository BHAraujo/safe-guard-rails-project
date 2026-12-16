import { END, START, StateGraph } from "@langchain/langgraph";
import { SafeguardState, type GraphState } from "./schema/schema.js";
import { createSystemAndUserPromptNode } from "./nodes/createSystemAndUserPromptNode.js";
import { llmAgentNode } from "./nodes/llmAgentNode.js";
import { blockedNode } from "./nodes/blockedNode.js";
import { llmAgent, llmSafeGuardRails } from "./llms/llms.js";
import { routeAfterGuardrails } from "./nodes/routeAfterGuardrails.js";
import { llmSafeGuardNode } from "./nodes/llmSafeGuardNode.js";



export function startGraph() {

    // const service = new OpenRouterService();
    const workflow = new StateGraph({
        stateSchema: SafeguardState
    })
        .addNode('createSystemAndUserPrompt', createSystemAndUserPromptNode())
        
        .addNode('llmSafeGuardNode', llmSafeGuardNode(llmSafeGuardRails))    
    
        .addNode('llmAgentNode', llmAgentNode(llmAgent))    
        
        .addNode('blockedNode', blockedNode())

        // Set entry point
        .addEdge(START, 'createSystemAndUserPrompt')

        .addEdge('createSystemAndUserPrompt', 'llmSafeGuardNode')

        // Define conditional edge after guardrails check
        .addConditionalEdges(
            'llmSafeGuardNode',
            (state: GraphState) => routeAfterGuardrails(state),
            {
                llmAgentNode: 'llmAgentNode',
                blockedNode: 'blockedNode',
            }
        )
        
        .addEdge('llmAgentNode', END)
        
        .addEdge('blockedNode', END);

    return workflow.compile();
}




