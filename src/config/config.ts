import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";


const __dirname = path.dirname(fileURLToPath(import.meta.url));

export const LLM_CONFIG = Object.freeze({
    openRouterApiKey: process.env['OPENROUTER_API_KEY'],
    llmSafeGuardRails: "openai/gpt-oss-safeguard-20b",
    llmAgent: "openai/gpt-6.3-astra"

})


export const PROMPTS_CONFIG = Object.freeze({
    blocked: readFileSync(
      path.join(__dirname, "../prompt/blocked.txt"),
      "utf-8"
    ),
    system:readFileSync(
      path.join(__dirname, "../prompt/system.txt"),
      "utf-8"
    ),
    user: readFileSync(
      path.join(__dirname, "../prompt/user.txt"),
      "utf-8"
    )
    
})

export const USER_AND_ROLE_CONFIG = Object.freeze({
  user: {username: process.env.USER_NAME || 'Galzera', role: process.env.USER_ROLE}
})