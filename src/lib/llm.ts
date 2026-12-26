// Kiko con IA en la videollamada: se habla con la función kiko-chat de Supabase,
// que guarda la clave de Claude. Hace falta tener sesión; sin ella se usa la práctica sin conexión.
import { supabase } from './supabase'
import type { CourseId, LevelId } from '../types'

// Apagado hasta configurar la clave de Claude en Supabase y poner VITE_KIKO_AI=true al publicar
export const llmAvailable = !!supabase && import.meta.env.VITE_KIKO_AI === 'true'
export const llmModel = 'Kiko IA'

export interface ChatMessage {
  role: 'user' | 'assistant'
  content: string
}

export interface LlmReply {
  reply: string
  translation?: string
  /** Mensajes con IA que quedan hoy */
  left?: number
}

export class LlmLimitError extends Error {}

export async function askLlm(course: CourseId, level: LevelId, messages: ChatMessage[]): Promise<LlmReply> {
  if (!supabase) throw new Error('sin servidor')
  const { data, error } = await supabase.functions.invoke('kiko-chat', { body: { course, level, messages } })
  if (error) {
    const status = (error as { context?: { status?: number } }).context?.status
    if (status === 429) throw new LlmLimitError('límite diario')
    throw error
  }
  if (!data || typeof data.reply !== 'string' || !data.reply) throw new Error('respuesta vacía')
  return { reply: data.reply, translation: data.translation || undefined, left: typeof data.left === 'number' ? data.left : undefined }
}
