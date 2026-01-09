import { Assistant } from "@/lib/types/assistant"
import { buildSystemPrompt } from "./prompts"

export async function generateAIResponse(
  userPrompt: string,
  assistant: Assistant
) {
  const prompt = buildSystemPrompt(userPrompt, assistant)

  const res = await fetch("/api/ai", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ prompt }),
  })

  if (!res.ok) throw new Error("Error al generar respuesta")

  const data = await res.json()
  return data.description
}
