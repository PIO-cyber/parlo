import type { Course } from '../../types'
import { mc, ord, unit, voz } from '../builders'
import { enBasics } from './basics'
import { enBeginner2, enIntermediate2 } from './extra'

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
  units: [
    enBasics,
    unit('en', 'beginner', 'Primeros pasos', 'Saluda, preséntate, cuenta y habla de tu familia', [
      {
        title: 'Saludos',
        emoji: '👋',
        exercises: [
          mc('¿Cómo se dice «Hola»?', ['Hello', 'Goodbye', 'Thanks', 'Please'], 'Hello', { speak: 'Hello' }),
          mc('¿Qué significa?', ['Buenos días', 'Buenas noches', 'Adiós', 'Gracias'], 'Buenos días', {
            display: 'Good morning',
            speak: 'Good morning',
          }),
          ord('Traduce esta frase', 'Hola, ¿cómo estás?', 'Hello how are you', ['is', 'old', 'am']),
          voz('🌙', 'Buenas noches (al despedirte)', ['good night', 'goodnight'], 'Good night'),
          mc('Completa: «Thank you! — You\'re ___»', ['welcome', 'please', 'sorry', 'fine'], 'welcome', {
            why: '«You\'re welcome» es la respuesta habitual a «thank you»: de nada.',
          }),
        ],
      },
      {
        title: 'Presentarse',
        emoji: '🙋',
        exercises: [
          mc('¿Cómo se dice «Me llamo Ana»?', ['My name is Ana', 'Your name is Ana', 'I am name Ana', 'What is Ana?'], 'My name is Ana'),
          mc('¿Qué significa?', ['¿De dónde eres?', '¿Cómo te llamas?', '¿Cuántos años tienes?', '¿Dónde vives?'], '¿De dónde eres?', {
            display: 'Where are you from?',
            speak: 'Where are you from?',
          }),
          ord('Traduce esta frase', 'Yo soy de México', 'I am from Mexico', ['is', 'are', 'of']),
          voz('🤝', 'Encantado de conocerte', ['nice to meet you', 'pleased to meet you'], 'Nice to meet you'),
          mc('Completa: «She ___ a teacher.»', ['is', 'am', 'are', 'be'], 'is', {
            why: 'Con he / she / it el verbo «to be» es «is».',
          }),
        ],
      },
      {
        title: 'Números',
        emoji: '🔢',
        exercises: [
          mc('¿Cuál es el número 3?', ['three', 'two', 'four', 'tree'], 'three', { speak: 'three' }),
          mc('¿Qué número es?', ['12', '20', '2', '11'], '12', { display: 'twelve', speak: 'twelve' }),
          ord('Traduce esta frase', 'Tengo veinte años', 'I am twenty years old', ['have', 'twelve', 'has'], {
            why: 'En inglés la edad se dice con «to be»: I am twenty (years old), no «I have».',
          }),
          voz('5️⃣', 'El número cinco', ['five'], 'five'),
          mc('¿Cómo se dice «cien»?', ['one hundred', 'one thousand', 'ten', 'one million'], 'one hundred'),
        ],
      },
      {
        title: 'Familia',
        emoji: '👨‍👩‍👧',
        exercises: [
          mc('¿Cómo se dice «hermana»?', ['sister', 'brother', 'mother', 'daughter'], 'sister', { speak: 'sister' }),
          mc('¿Qué significa?', ['Mis padres', 'Mis hermanos', 'Mis abuelos', 'Mis hijos'], 'Mis padres', {
            display: 'My parents',
            speak: 'My parents',
          }),
          ord('Traduce esta frase', 'Tengo un hermano', 'I have a brother', ['am', 'an', 'sister']),
          voz('👵', 'Abuela', ['grandmother', 'grandma', 'granny'], 'grandmother'),
          mc('Completa: «This is ___ dog.» (de él)', ['his', 'her', 'he', 'him'], 'his', {
            why: '«His» es el posesivo de «he» (de él). «Her» sería de ella.',
          }),
        ],
      },
    ]),
    enBeginner2,
    unit('en', 'intermediate', 'Vida diaria', 'Rutinas, compras, direcciones y pasado', [
      {
        title: 'Rutina',
        emoji: '⏰',
        exercises: [
          mc('¿Qué significa?', ['Me levanto a las siete', 'Me acuesto a las siete', 'Desayuno a las siete', 'Salgo a las siete'], 'Me levanto a las siete', {
            display: 'I get up at seven',
            speak: 'I get up at seven',
          }),
          mc('Completa: «He ___ to work by bus.»', ['goes', 'go', 'going', 'gone'], 'goes', {
            why: 'En presente simple, con he / she / it se añade -s (o -es): he goes.',
          }),
          ord('Traduce esta frase', 'Normalmente desayuno a las ocho', 'I usually have breakfast at eight', ['in', 'on', 'make']),
          voz('🦷', 'Cepillarse los dientes', ['brush my teeth', 'brush your teeth', 'brush teeth'], 'brush my teeth'),
          mc('¿Qué palabra significa «nunca»?', ['never', 'always', 'often', 'sometimes'], 'never'),
        ],
      },
      {
        title: 'De compras',
        emoji: '🛒',
        exercises: [
          mc('¿Cómo preguntas el precio?', ['How much is it?', 'How many is it?', 'What time is it?', 'Where is it?'], 'How much is it?', {
            why: '«How much» se usa con precios y cosas incontables; «how many», con cosas contables.',
          }),
          mc('¿Qué significa?', ['¿Puedo pagar con tarjeta?', '¿Tiene cambio?', '¿Dónde está la caja?', '¿Está en oferta?'], '¿Puedo pagar con tarjeta?', {
            display: 'Can I pay by card?',
            speak: 'Can I pay by card?',
          }),
          ord('Traduce esta frase', 'Quisiera dos manzanas, por favor', "I'd like two apples please", ['want', 'an', 'apple']),
          voz('🧾', 'El recibo / el ticket', ['receipt', 'the receipt', 'a receipt'], 'receipt'),
          mc('Completa: «There ___ some milk in the fridge.»', ['is', 'are', 'be', 'am'], 'is', {
            why: '«Milk» es incontable, así que va con «there is».',
          }),
        ],
      },
      {
        title: 'Direcciones',
        emoji: '🗺️',
        exercises: [
          mc('¿Qué significa «turn left»?', ['Gira a la izquierda', 'Gira a la derecha', 'Sigue recto', 'Da la vuelta'], 'Gira a la izquierda', {
            speak: 'Turn left',
          }),
          mc('¿Cómo se dice «Sigue recto»?', ['Go straight ahead', 'Go back', 'Turn right', 'Stop here'], 'Go straight ahead'),
          ord('Traduce esta frase', '¿Dónde está la estación?', 'Where is the station', ['what', 'are', 'a']),
          voz('🚉', 'Al lado de', ['next to'], 'next to'),
          mc('Completa: «The bank is ___ the corner.»', ['on', 'in', 'at', 'of'], 'on', {
            why: 'Se dice «on the corner» (en la esquina, vista desde la calle).',
          }),
        ],
      },
      {
        title: 'El pasado',
        emoji: '⏪',
        exercises: [
          mc('¿Cuál es el pasado de «go»?', ['went', 'goed', 'gone', 'goes'], 'went', {
            why: '«Go» es irregular: go – went – gone.',
          }),
          mc('¿Qué significa?', ['Ayer vi una película', 'Mañana veré una película', 'Hoy veo una película', 'Nunca veo películas'], 'Ayer vi una película', {
            display: 'Yesterday I watched a film',
            speak: 'Yesterday I watched a film',
          }),
          ord('Traduce esta frase', '¿Qué hiciste el fin de semana?', 'What did you do at the weekend', ['does', 'done', 'make']),
          voz('🍽️', 'Comí (pasado de comer)', ['ate', 'i ate'], 'ate'),
          mc('Completa: «I ___ see him last night.» (negativa)', ["didn't", "don't", "wasn't", "haven't"], "didn't", {
            why: 'El pasado simple en negativa se forma con «didn\'t» + verbo en infinitivo.',
          }),
        ],
      },
    ]),
    enIntermediate2,
    unit('en', 'advanced', 'Inglés avanzado', 'Trabajo, condicionales, phrasal verbs y opiniones', [
      {
        title: 'En el trabajo',
        emoji: '💼',
        exercises: [
          mc('¿Qué significa «deadline»?', ['Fecha límite', 'Línea muerta', 'Reunión', 'Jefe'], 'Fecha límite'),
          mc('¿Qué frase es más formal para un email?', ['I look forward to hearing from you', 'Talk soon!', 'See ya', 'Write me back'], 'I look forward to hearing from you'),
          ord('Traduce esta frase', '¿Podemos programar una reunión?', 'Can we schedule a meeting', ['do', 'make', 'meet']),
          voz('📊', 'Una presentación (de trabajo)', ['presentation', 'a presentation'], 'presentation'),
          mc('Completa: «I have been working here ___ 2020.»', ['since', 'for', 'from', 'during'], 'since', {
            why: '«Since» va con un punto en el tiempo (2020); «for», con una duración (five years).',
          }),
        ],
      },
      {
        title: 'Condicionales',
        emoji: '🤔',
        exercises: [
          mc('Completa: «If I ___ rich, I would travel.»', ['were', 'am', 'will be', 'be'], 'were', {
            why: 'Segundo condicional: If + pasado (were) …, would + verbo. Se usa «were» con todas las personas.',
          }),
          mc('¿Qué significa?', ['Si llueve, me quedaré en casa', 'Si lloviera, me quedaría', 'Si hubiera llovido…', 'Cuando llueve, me quedo'], 'Si llueve, me quedaré en casa', {
            display: "If it rains, I'll stay at home",
            speak: "If it rains, I'll stay at home",
          }),
          ord('Traduce esta frase', 'Si lo hubiera sabido, te habría llamado', 'If I had known I would have called you', ['will', 'knew', 'has']),
          voz('💭', 'Ojalá (deseo)', ['i wish', 'wish'], 'I wish'),
          mc('«Unless» significa…', ['A menos que', 'Aunque', 'Porque', 'Mientras'], 'A menos que'),
        ],
      },
      {
        title: 'Phrasal verbs',
        emoji: '🧩',
        exercises: [
          mc('¿Qué significa «give up»?', ['Rendirse', 'Regalar', 'Levantarse', 'Devolver'], 'Rendirse'),
          mc('¿Qué significa «look for»?', ['Buscar', 'Cuidar', 'Mirar fijamente', 'Esperar'], 'Buscar'),
          ord('Traduce esta frase', 'Me llevo bien con mi hermano', 'I get on well with my brother', ['along', 'have', 'to']),
          voz('🔍', 'Averiguar / descubrir', ['find out', 'to find out'], 'find out'),
          mc('Completa: «Please turn ___ the lights.» (apagar)', ['off', 'on', 'up', 'out'], 'off', {
            why: '«Turn off» = apagar; «turn on» = encender.',
          }),
        ],
      },
      {
        title: 'Opiniones',
        emoji: '🗣️',
        exercises: [
          mc('¿Cuál expresa desacuerdo con educación?', ["I see your point, but…", 'You are wrong.', 'No way!', 'Whatever.'], "I see your point, but…"),
          mc('¿Qué significa «on the other hand»?', ['Por otro lado', 'A mano', 'De hecho', 'Sin embargo nunca'], 'Por otro lado'),
          ord('Traduce esta frase', 'En mi opinión, es una buena idea', 'In my opinion it is a good idea', ['on', 'for', 'an']),
          voz('✅', 'Estoy de acuerdo', ['i agree', 'agree'], 'I agree'),
          mc('Completa: «It\'s worth ___ a try.»', ['giving', 'give', 'to give', 'gave'], 'giving', {
            why: 'Después de «it\'s worth» se usa el verbo con -ing.',
          }),
        ],
      },
    ]),
  ],
}
