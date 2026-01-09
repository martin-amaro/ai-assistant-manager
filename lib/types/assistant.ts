export interface Assistant {
  id: string
  name: string
  language: string
  tone: string
  responseLength: {
    short: number
    medium: number
    long: number
  }
  icon?: string
  audioEnabled: boolean
  rules: string
}
