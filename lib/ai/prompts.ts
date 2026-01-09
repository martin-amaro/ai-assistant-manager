import { Assistant } from "@/lib/types/assistant"
import { getTone } from "../mapping/tones"
import { getLanguage } from "../mapping/languages"

export function buildSystemPrompt(
  userPrompt: string,
  assistant: Assistant
) {
  return `
Eres un asistente de IA llamado "${assistant.name}".

Idioma:
Responde exclusivamente en ${getLanguage(assistant.language)}.

Tono:
Tu tono debe ser ${getTone(assistant.tone)}.

Reglas obligatorias:
${assistant.rules || "No hay reglas adicionales."}

Pregunta del usuario:
${userPrompt}
`
}
