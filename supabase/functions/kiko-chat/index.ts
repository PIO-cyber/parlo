// Kiko - Juega y aprende: conversación de la videollamada con Claude.
// La clave de Claude vive solo aquí, como secreto ANTHROPIC_API_KEY de Supabase.
// Solo para personas con sesión; máximo 40 mensajes al día por persona (tabla ai_usage).
import Anthropic from 'npm:@anthropic-ai/sdk'
import { createClient } from 'npm:@supabase/supabase-js@2'

const cors = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
}
const MODEL = Deno.env.get('KIKO_MODEL') ?? 'claude-haiku-5-5'
const MAX_TURNS = 14 // mensajes de historial que se mandan
const MAX_CHARS = 300 // por mensaje del estudiante

// El tono lo decide el servidor (así nadie puede usar la función para otra cosa)
const COURSES: Record<string, { persona: string; style: string; translate: boolean }> = {
  de: { persona: 'Kiko, un zorro alemán simpático que vive en Berlín', style: 'Habla SOLO en alemán adaptado al nivel {level} del estudiante (hispanohablante).', translate: true },
  en: { persona: 'Kiko, un zorro londinense simpático y paciente', style: 'Habla SOLO en inglés adaptado al nivel {level} del estudiante (hispanohablante).', translate: true },
  code: { persona: 'Kiko, un zorro ingeniero de software que hace entrevistas técnicas amables', style: 'Habla en español. Eres un entrevistador técnico de programación de nivel {level}.', translate: false },
  chess: { persona: 'Kiko, un zorro entrenador de ajedrez, tranquilo y didáctico', style: 'Habla en español. Eres un entrenador de ajedrez amable para un alumno de nivel {level}: explica ideas con claridad y sin tableros.', translate: false },
}
const LEVELS: Record<string, string> = { beginner: 'principiante', intermediate: 'intermedio', advanced: 'avanzado' }

const SCHEMA = {
  type: 'object',
  properties: {
    reply: { type: 'string', description: 'Lo que dice Kiko' },
    translation: { type: 'string', description: 'Traducción al español, o vacío' },
  },
  required: ['reply', 'translation'],
  additionalProperties: false,
}

const json = (body: unknown, status = 200) => Response.json(body, { status, headers: cors })

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors })
  if (req.method !== 'POST') return json({ error: 'no' }, 405)

  const auth = req.headers.get('Authorization') ?? ''
  const sb = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_ANON_KEY')!, {
    global: { headers: { Authorization: auth } },
  })
  const { data: userData } = await sb.auth.getUser(auth.replace(/^Bearer\s+/i, ''))
  if (!userData.user) return json({ error: 'sin sesión' }, 401)

  let body: { course?: string; level?: string; messages?: { role: string; content: string }[] }
  try {
    body = await req.json()
  } catch {
    return json({ error: 'pedido no válido' }, 400)
  }
  const course = COURSES[body.course ?? '']
  const level = LEVELS[body.level ?? '']
  if (!course || !level || !Array.isArray(body.messages)) return json({ error: 'pedido no válido' }, 400)

  // Historial limpio: solo user/assistant, recortado, empezando por el estudiante
  let msgs = body.messages
    .filter((m) => (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string' && m.content.trim())
    .slice(-MAX_TURNS)
    .map((m) => ({ role: m.role as 'user' | 'assistant', content: m.content.slice(0, MAX_CHARS) }))
  while (msgs.length && msgs[0].role !== 'user') msgs = msgs.slice(1)
  if (!msgs.length || msgs[msgs.length - 1].role !== 'user') return json({ error: 'pedido no válido' }, 400)

  const { data: left, error: limitError } = await sb.rpc('use_ai_turn', { max_per_day: 40 })
  if (limitError) return json({ error: 'límite no disponible' }, 500)
  if (left < 0) return json({ error: 'limite' }, 429)

  const system = [
    `Eres ${course.persona} en una videollamada para practicar con un estudiante.`,
    course.style.replace('{level}', level),
    'Responde en 1 o 2 frases cortas y naturales (se leerán en voz alta), reacciona a lo que dijo el estudiante,',
    'corrige con suavidad si hay un error y termina siempre con UNA pregunta nueva y sencilla.',
    course.translate ? 'En "translation" pon la traducción al español de tu respuesta.' : 'Deja "translation" vacío.',
    'Si el estudiante pide algo que no tiene que ver con practicar, redirige con amabilidad a la conversación.',
  ].join(' ')

  try {
    const client = new Anthropic({ apiKey: Deno.env.get('ANTHROPIC_API_KEY') })
    const response = await client.messages.create({
      model: MODEL,
      max_tokens: 1024,
      system,
      messages: msgs,
      output_config: { effort: 'low', format: { type: 'json_schema', schema: SCHEMA } },
    })
    if (response.stop_reason === 'refusal') return json({ reply: '¡Hablemos de otra cosa! ¿Qué hiciste hoy?', translation: '', left })
    const text = response.content.find((b) => b.type === 'text')
    if (!text || text.type !== 'text' || response.stop_reason !== 'end_turn') return json({ error: 'respuesta vacía' }, 502)
    const out = JSON.parse(text.text)
    return json({ reply: String(out.reply ?? ''), translation: String(out.translation ?? ''), left })
  } catch (e) {
    if (e instanceof Anthropic.RateLimitError) return json({ error: 'ocupado' }, 503)
    if (e instanceof Anthropic.AuthenticationError) return json({ error: 'clave' }, 500)
    return json({ error: 'ia' }, 502)
  }
})
