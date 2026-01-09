export const TONES = {
  friendly: "Amigable",
  professional: "Profesional",
  casual: "Casual",
  formal: "Formal",
} as const

export function getTone(toneId: string) {
  return TONES[toneId as keyof typeof TONES] || "Amigable"
}
