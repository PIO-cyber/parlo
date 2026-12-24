import type { Course } from '../../types'

// ── 🇬🇧 INGLÉS ──────────────────────────────────────────────────────────────
export const english: Course = {
  id: 'en',
  name: 'Inglés',
  flag: '🇬🇧',
  speechLang: 'en-US',
  voiceInstruction: 'Dilo en inglés',
  info: 'Del «hello» a reuniones de trabajo, viajes y phrasal verbs.',
  levelQuestion: '¿Cuánto inglés sabes ya?',
  hintsQuotedOnly: true,
  hintListLabel: 'Palabras en inglés de esta lección.',
  callIntro: 'Kiko te hará preguntas en inglés. Respóndele en voz alta.',
  callPlaceholder: 'O escribe tu respuesta en inglés…',
  llmStyle:
    'Habla SOLO en inglés adaptado al nivel {level} del estudiante (hispanohablante). Incluye en "translation" la traducción al español.',
  units: [],
}
