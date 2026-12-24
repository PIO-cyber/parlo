import type { Course } from '../../types'

// ── ♟️ AJEDREZ ─────────────────────────────────────────────────────────────
export const chess: Course = {
  id: 'chess',
  name: 'Ajedrez',
  flag: '♟️',
  speechLang: 'es-ES',
  voiceInstruction: 'Dilo en voz alta',
  info: 'Piezas, notación, tácticas, aperturas y finales.',
  levelQuestion: '¿Cuánto sabes ya de ajedrez?',
  hintsQuotedOnly: false,
  hintListLabel: 'Términos de ajedrez de esta lección.',
  callIntro: 'Kiko, tu entrenador de ajedrez, te hará preguntas. Respóndele en voz alta en español.',
  callPlaceholder: 'O escribe tu respuesta…',
  llmStyle:
    'Habla en español. Eres un entrenador de ajedrez amable para un alumno de nivel {level}: explica ideas con claridad y sin tableros. Deja "translation" vacío.',
  units: [],
}
