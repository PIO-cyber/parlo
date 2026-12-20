// Cliente opcional para un LLM compatible con /chat/completions (OpenAI y similares).
// Si no hay clave configurada, la videollamada usa el motor offline.

const API_KEY = import.meta.env.VITE_LLM_API_KEY || import.meta.env.VITE_OPENAI_API_KEY || ''
const BASE_URL = (import.meta.env.VITE_LLM_BASE_URL || 'https://api.openai.com/v1').replace(/\/$/, '')
const MODEL = import.meta.env.VITE_LLM_MODEL || 'gpt-4o-mini'

export const llmEnabled = API_KEY.length > 0
export const llmModel = MODEL

export interface ChatMessage {
  role: 'system' | 'user' | 'assistant'
  content: string
}

export interface LlmReply {
  reply: string
  translation?: string
}

export function buildSystemPrompt(opts: { persona: string; course: 'de' | 'code'; levelLabel: string }): string {
  const lang =
    opts.course === 'de'
      ? `Habla SOLO en alemán adaptado al nivel ${opts.levelLabel} del estudiante (hispanohablante). Incluye en "translation" la traducción al español.`
      : `Habla en español. Eres un entrevistador técnico de programación de nivel ${opts.levelLabel}. Deja "translation" vacío.`
  return [
    `Eres ${opts.persona} en una videollamada para practicar.`,
    lang,
    'Responde en 1-2 frases cortas y naturales (se leerán en voz alta), reacciona a lo que dijo el estudiante,',
    'corrige con suavidad si hay un error y termina siempre con UNA pregunta nueva y sencilla.',
    'Devuelve EXCLUSIVAMENTE JSON válido con la forma {"reply": "...", "translation": "..."}.',
  ].join(' ')
}

export async function askLlm(messages: ChatMessage[], signal?: AbortSignal): Promise<LlmReply> {
  const res = await fetch(`${BASE_URL}/chat/completions`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${API_KEY}` },
    body: JSON.stringify({ model: MODEL, messages, temperature: 0.7, max_tokens: 200 }),
    signal,
  })
  if (!res.ok) throw new Error(`LLM ${res.status}`)
  const data = await res.json()
  const content: string = data?.choices?.[0]?.message?.content ?? ''
  const jsonText = content.match(/\{[\s\S]*\}/)?.[0]
  if (jsonText) {
    try {
      const parsed = JSON.parse(jsonText)
      if (typeof parsed.reply === 'string') return { reply: parsed.reply, translation: parsed.translation || undefined }
    } catch {
      /* cae al texto plano */
    }
  }
  return { reply: content.trim() }
}
