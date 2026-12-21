import type { Course, CourseId, Exercise, Lesson, LevelId, Unit } from '../types'
import { EXPLANATIONS } from './explanations'

// ── Helpers para escribir ejercicios de forma compacta ──────────────────────
const mc = (
  prompt: string,
  options: string[],
  answer: string,
  extra: { display?: string; code?: boolean; speak?: string; why?: string } = {},
): Exercise => ({ kind: 'choice', prompt, options, answer, ...extra })

const ord = (
  prompt: string,
  display: string,
  answer: string | string[],
  distractors: string[],
  opts: { code?: boolean; why?: string } = {},
): Exercise => ({
  kind: 'order',
  prompt,
  display,
  answer: Array.isArray(answer) ? answer : answer.split(' '),
  distractors,
  code: opts.code ?? false,
  why: opts.why,
})

const voz = (emoji: string, concept: string, answers: string[], hint: string, prompt = ''): Exercise => ({
  kind: 'voice',
  prompt,
  emoji,
  concept,
  answers,
  hint,
})

const UNIT_STYLE: Record<LevelId, { color: string; shadow: string; label: string }> = {
  beginner: { color: '#58CC02', shadow: '#58A700', label: 'Principiante' },
  intermediate: { color: '#1CB0F6', shadow: '#1899D6', label: 'Intermedio' },
  advanced: { color: '#CE82FF', shadow: '#A568CC', label: 'Avanzado' },
}

export const LEVEL_LABEL: Record<LevelId, string> = {
  beginner: 'Principiante',
  intermediate: 'Intermedio',
  advanced: 'Avanzado',
}

const unit = (
  course: CourseId,
  level: LevelId,
  title: string,
  subtitle: string,
  lessons: Omit<Lesson, 'id'>[],
): Unit => ({
  level,
  title,
  subtitle,
  color: UNIT_STYLE[level].color,
  shadow: UNIT_STYLE[level].shadow,
  lessons: lessons.map((l, i) => {
    const id = `${course}-${level}-${i + 1}`
    return { ...l, id, exercises: l.exercises.map((ex, j) => {
        const exId = `${id}-${j + 1}`
        return { ...ex, id: exId, why: ex.why ?? EXPLANATIONS[exId] }
      }) }
  }),
})

// ── 🇩🇪 ALEMÁN ──────────────────────────────────────────────────────────────
const german: Course = {
  id: 'de',
  name: 'Alemán',
  flag: '🇩🇪',
  speechLang: 'de-DE',
  voiceInstruction: 'Dilo en alemán',
  units: [
    unit('de', 'beginner', 'Primeros pasos', 'Saluda, preséntate, cuenta y pide comida', [
      {
        title: 'Saludos',
        emoji: '👋',
        exercises: [
          mc('¿Cómo se dice «Hola»?', ['Hallo', 'Tschüss', 'Danke', 'Bitte'], 'Hallo', { speak: 'Hallo' }),
          mc('¿Qué significa?', ['Buenos días', 'Buenas noches', 'Adiós', 'Gracias'], 'Buenos días', {
            display: 'Guten Morgen',
            speak: 'Guten Morgen',
          }),
          ord('Traduce esta frase', 'Buenas tardes, ¿cómo estás?', 'Guten Tag wie geht es dir', ['Abend', 'bist', 'ich']),
          voz('☀️', 'Buenos días', ['guten morgen'], 'Guten Morgen'),
          mc('Completa: «Danke! — ___»', ['Bitte', 'Hallo', 'Nein', 'Ja'], 'Bitte'),
        ],
      },
      {
        title: 'Presentarse',
        emoji: '🙋',
        exercises: [
          mc('¿Cómo se dice «Me llamo Ana»?', ['Ich heiße Ana', 'Du heißt Ana', 'Ich bin müde', 'Wie heißt du?'], 'Ich heiße Ana'),
          mc('¿Qué significa?', ['¿De dónde eres?', '¿Cómo te llamas?', '¿Cuántos años tienes?', '¿Dónde vives?'], '¿De dónde eres?', {
            display: 'Woher kommst du?',
            speak: 'Woher kommst du?',
          }),
          ord('Traduce esta frase', 'Yo soy de España', 'Ich komme aus Spanien', ['bin', 'du', 'nach']),
          voz('🤝', 'Encantado / Mucho gusto', ['freut mich'], 'Freut mich'),
          mc('Completa: «Du ___ Lukas.»', ['heißt', 'heiße', 'heißen', 'heißte'], 'heißt'),
        ],
      },
      {
        title: 'Números',
        emoji: '🔢',
        exercises: [
          mc('¿Cuál es el número 3?', ['drei', 'zwei', 'vier', 'acht'], 'drei', { speak: 'drei' }),
          mc('¿Qué número es?', ['10', '2', '7', '12'], '10', { display: 'zehn', speak: 'zehn' }),
          ord('Traduce esta frase', 'Tengo dos hermanos', 'Ich habe zwei Geschwister', ['drei', 'bist', 'hat']),
          voz('5️⃣', 'El número cinco', ['fünf'], 'fünf'),
          mc('¿Cómo se dice «veinte»?', ['zwanzig', 'zwölf', 'zweihundert', 'zwei'], 'zwanzig'),
        ],
      },
      {
        title: 'Comida',
        emoji: '🥨',
        exercises: [
          mc('¿Qué es «das Brot»?', ['El pan', 'El agua', 'La manzana', 'El queso'], 'El pan', { speak: 'das Brot' }),
          mc('¿Cómo se dice «el agua»?', ['das Wasser', 'der Wein', 'die Milch', 'der Saft'], 'das Wasser'),
          ord('Traduce esta frase', 'Quiero un café, por favor', 'Ich möchte einen Kaffee bitte', ['eine', 'Tee', 'hast']),
          voz('🍎', 'La manzana', ['der apfel', 'apfel'], 'der Apfel'),
          mc('«Ich habe Hunger» significa…', ['Tengo hambre', 'Tengo sed', 'Estoy lleno', 'Me gusta'], 'Tengo hambre', {
            speak: 'Ich habe Hunger',
          }),
        ],
      },
    ]),
    unit('de', 'intermediate', 'Vida diaria', 'Muévete por la ciudad, cuenta tu día y habla del pasado', [
      {
        title: 'En la ciudad',
        emoji: '🏙️',
        exercises: [
          mc(
            '¿Qué significa?',
            ['¿Dónde está la estación de tren?', '¿Cuándo sale el tren?', '¿Dónde está el banco?', '¿Cuánto cuesta el billete?'],
            '¿Dónde está la estación de tren?',
            { display: 'Wo ist der Bahnhof?', speak: 'Wo ist der Bahnhof?' },
          ),
          mc('Completa: «Ich gehe ___ Supermarkt.»', ['in den', 'in der', 'auf dem', 'zu der'], 'in den'),
          ord('Traduce esta frase', 'Gire a la izquierda en el semáforo', 'Biegen Sie an der Ampel links ab', ['rechts', 'die', 'geht']),
          voz('🚇', 'El metro', ['die u-bahn', 'u-bahn', 'u bahn'], 'die U-Bahn'),
          mc('«geradeaus» significa…', ['Todo recto', 'A la derecha', 'Detrás', 'Cerca'], 'Todo recto', { speak: 'geradeaus' }),
        ],
      },
      {
        title: 'Rutina diaria',
        emoji: '⏰',
        exercises: [
          mc('Completa: «Ich ___ um 7 Uhr auf.»', ['stehe', 'stehst', 'steht', 'stehen'], 'stehe'),
          mc('¿Qué significa «sich duschen»?', ['Ducharse', 'Vestirse', 'Despertarse', 'Peinarse'], 'Ducharse'),
          ord('Traduce esta frase', 'Por la tarde trabajo en casa', 'Am Nachmittag arbeite ich zu Hause', ['Abend', 'bin', 'nach']),
          voz('😴', 'Estoy cansado/a', ['ich bin müde'], 'Ich bin müde'),
          mc('¿Qué hora es «halb acht»?', ['7:30', '8:30', '8:00', '7:15'], '7:30', { speak: 'halb acht' }),
        ],
      },
      {
        title: 'El pasado (Perfekt)',
        emoji: '⏪',
        exercises: [
          mc('Completa: «Ich ___ gestern Fußball gespielt.»', ['habe', 'bin', 'hat', 'war'], 'habe'),
          mc('Completa: «Wir sind nach Berlin ___.»', ['gefahren', 'gefahrt', 'fahren', 'gefuhren'], 'gefahren'),
          ord('Traduce esta frase', 'Ayer comí pizza', 'Gestern habe ich Pizza gegessen', ['bin', 'essen', 'hat']),
          voz('📖', 'He leído un libro', ['ich habe ein buch gelesen'], 'Ich habe ein Buch gelesen'),
          mc('¿Qué verbo forma el Perfekt con «sein»?', ['gehen', 'machen', 'kaufen', 'lernen'], 'gehen'),
        ],
      },
      {
        title: 'De compras',
        emoji: '🛍️',
        exercises: [
          mc(
            '¿Qué significa?',
            ['¿Cuánto cuesta esto?', '¿Qué es esto?', '¿Tiene otra talla?', '¿Puedo pagar con tarjeta?'],
            '¿Cuánto cuesta esto?',
            { display: 'Was kostet das?', speak: 'Was kostet das?' },
          ),
          mc('Completa: «Kann ich mit Karte ___?»', ['bezahlen', 'kaufen', 'kosten', 'geben'], 'bezahlen'),
          ord('Traduce esta frase', 'Busco una chaqueta azul', 'Ich suche eine blaue Jacke', ['blauen', 'einen', 'Hose']),
          voz('💶', 'Es demasiado caro', ['das ist zu teuer', 'zu teuer'], 'Das ist zu teuer'),
          mc('«die Größe» significa…', ['La talla', 'El precio', 'El color', 'La tienda'], 'La talla'),
        ],
      },
    ]),
    unit('de', 'advanced', 'Alemán avanzado', 'Trabajo, opiniones, Konjunktiv II y viajes', [
      {
        title: 'Mundo laboral',
        emoji: '💼',
        exercises: [
          mc('¿Qué significa «das Vorstellungsgespräch»?', ['La entrevista de trabajo', 'La reunión', 'El contrato', 'El currículum'], 'La entrevista de trabajo', {
            speak: 'das Vorstellungsgespräch',
          }),
          mc('Completa: «Ich bewerbe mich ___ die Stelle.»', ['um', 'für', 'auf', 'an'], 'um'),
          ord('Traduce esta frase', 'Tengo cinco años de experiencia', 'Ich habe fünf Jahre Berufserfahrung', ['Jahren', 'bin', 'Arbeit']),
          voz('🤝', 'El trabajo en equipo', ['teamarbeit', 'die teamarbeit', 'team arbeit'], 'die Teamarbeit'),
          mc('«die Frist» significa…', ['El plazo', 'El sueldo', 'La jefa', 'La empresa'], 'El plazo'),
        ],
      },
      {
        title: 'Opiniones (weil / dass)',
        emoji: '💬',
        exercises: [
          mc(
            'Elige el orden correcto',
            [
              'Ich lerne Deutsch, weil ich in Berlin arbeite.',
              'Ich lerne Deutsch, weil ich arbeite in Berlin.',
              'Ich lerne Deutsch, weil arbeite ich in Berlin.',
              'Ich lerne Deutsch, weil in Berlin ich arbeite.',
            ],
            'Ich lerne Deutsch, weil ich in Berlin arbeite.',
          ),
          mc('Completa: «Ich glaube, ___ das eine gute Idee ist.»', ['dass', 'das', 'weil', 'ob'], 'dass'),
          ord('Traduce esta frase', 'Creo que tienes razón', 'Ich glaube dass du recht hast', ['bist', 'weil', 'das']),
          voz('🤔', 'En mi opinión…', ['meiner meinung nach'], 'Meiner Meinung nach'),
          mc('«Ich bin anderer Meinung» significa…', ['No estoy de acuerdo', 'Tengo otra pregunta', 'Estoy seguro', 'Me da igual'], 'No estoy de acuerdo', {
            speak: 'Ich bin anderer Meinung',
          }),
        ],
      },
      {
        title: 'Konjunktiv II',
        emoji: '✨',
        exercises: [
          mc('Completa: «Wenn ich Zeit ___, würde ich reisen.»', ['hätte', 'habe', 'hatte', 'haben'], 'hätte'),
          mc('¿Qué significa «Ich wäre gern Arzt»?', ['Me gustaría ser médico', 'Era médico', 'Soy médico', 'Seré médico'], 'Me gustaría ser médico', {
            speak: 'Ich wäre gern Arzt',
          }),
          ord('Traduce esta frase (formal)', '¿Podría ayudarme?', 'Könnten Sie mir helfen', ['können', 'mich', 'hilft']),
          voz('🏝️', 'Me gustaría viajar', ['ich würde gern reisen', 'ich würde gerne reisen'], 'Ich würde gern reisen'),
          mc('¿Cuál es la forma más cortés?', ['Ich hätte gern einen Tee.', 'Ich will einen Tee.', 'Gib mir einen Tee.', 'Tee!'], 'Ich hätte gern einen Tee.'),
        ],
      },
      {
        title: 'Viajes y cultura',
        emoji: '🏰',
        exercises: [
          mc('«die Sehenswürdigkeit» significa…', ['El lugar de interés turístico', 'La vista', 'El billete', 'El equipaje'], 'El lugar de interés turístico', {
            speak: 'die Sehenswürdigkeit',
          }),
          mc('Completa: «Obwohl es regnete, ___ wir spazieren.»', ['gingen', 'gehen', 'ging', 'gegangen'], 'gingen'),
          ord('Traduce esta frase', 'El tren tiene veinte minutos de retraso', 'Der Zug hat zwanzig Minuten Verspätung', ['ist', 'Minute', 'Bahn']),
          voz('🧳', 'El equipaje', ['das gepäck', 'gepäck'], 'das Gepäck'),
          mc('«Es kommt darauf an» significa…', ['Depende', 'Ya viene', 'Llega mañana', 'No importa'], 'Depende', {
            speak: 'Es kommt darauf an',
          }),
        ],
      },
    ]),
  ],
}

// ── 💻 PROGRAMACIÓN ─────────────────────────────────────────────────────────
const programming: Course = {
  id: 'code',
  name: 'Programación',
  flag: '💻',
  speechLang: 'en-US',
  voiceInstruction: 'Di el término en inglés',
  units: [
    unit('code', 'beginner', 'Fundamentos', 'Variables, tipos, condicionales y bucles', [
      {
        title: 'Variables',
        emoji: '📦',
        exercises: [
          mc('¿Qué es una variable?', ['Un nombre que guarda un valor', 'Un error del programa', 'Un tipo de bucle', 'Un archivo'], 'Un nombre que guarda un valor'),
          mc('¿Qué valor tiene x al final?', ['7', '5', '2', 'x + 2'], '7', { display: 'let x = 5;\nx = x + 2;', code: true }),
          ord('Ordena: declara una constante llamada pi', 'JavaScript', 'const pi = 3.14', ['==', 'if', '('], { code: true }),
          voz('📦', 'Una «caja» con nombre que guarda un dato', ['variable', 'a variable'], 'variable'),
          mc('¿Cuál es un nombre de variable válido?', ['userName', '2nombre', 'mi-variable', 'class'], 'userName'),
        ],
      },
      {
        title: 'Tipos de datos',
        emoji: '🔤',
        exercises: [
          mc('¿De qué tipo es "hola"?', ['string', 'number', 'boolean', 'null'], 'string'),
          mc('¿Qué devuelve?', ['"boolean"', '"string"', '"number"', '"true"'], '"boolean"', { display: 'typeof true', code: true }),
          ord('Ordena: guarda el texto hola en la variable saludo', 'JavaScript', ['let', 'saludo', '=', '"hola"'], ['hola', 'true', '=='], { code: true }),
          voz('✅', 'Tipo de dato que solo puede ser verdadero o falso', ['boolean', 'bool', 'booleans'], 'boolean'),
          mc('¿Qué resultado da en JavaScript?', ['"22"', '4', 'NaN', 'Error'], '"22"', { display: '"2" + 2', code: true }),
        ],
      },
      {
        title: 'Condicionales',
        emoji: '🔀',
        exercises: [
          mc('¿Qué imprime este código?', ['adulto', 'menor', 'nada', 'error'], 'adulto', {
            display: 'const edad = 20;\nif (edad >= 18) {\n  console.log("adulto");\n} else {\n  console.log("menor");\n}',
            code: true,
          }),
          mc('¿Qué operador significa «Y lógico» en JavaScript?', ['&&', '||', '!', '=='], '&&'),
          ord('Ordena: «si x es mayor que 10»', 'JavaScript', 'if ( x > 10 ) {', ['else', '<', '}'], { code: true }),
          voz('🔀', 'Palabra clave para «si no» en una condición', ['else'], 'else'),
          mc('¿Qué es === en JavaScript?', ['Igualdad estricta (valor y tipo)', 'Asignación', 'Igualdad que convierte tipos', 'Desigualdad'], 'Igualdad estricta (valor y tipo)'),
        ],
      },
      {
        title: 'Bucles',
        emoji: '🔁',
        exercises: [
          mc('¿Cuántas veces se ejecuta console.log?', ['3', '2', '4', 'Infinitas'], '3', {
            display: 'for (let i = 0; i < 3; i++) {\n  console.log(i);\n}',
            code: true,
          }),
          mc('¿Qué bucle se repite mientras una condición sea verdadera?', ['while', 'if', 'switch', 'return'], 'while'),
          ord('Ordena: un bucle que se repite 5 veces', 'Python', ['for', 'i', 'in', 'range(5):'], ['while', 'of', 'do'], { code: true }),
          voz('🔁', 'Estructura que repite un bloque de código', ['loop', 'a loop', 'loops'], 'loop'),
          mc('¿Qué palabra sale de un bucle inmediatamente?', ['break', 'continue', 'stop', 'exit'], 'break'),
        ],
      },
    ]),
    unit('code', 'intermediate', 'Construyendo programas', 'Funciones, arrays, objetos y depuración', [
      {
        title: 'Funciones',
        emoji: '🧩',
        exercises: [
          mc('¿Qué devuelve sumar(2, 3)?', ['5', '23', 'undefined', 'a + b'], '5', {
            display: 'function sumar(a, b) {\n  return a + b;\n}',
            code: true,
          }),
          mc('Los valores que recibe una función se llaman…', ['Parámetros', 'Bucles', 'Objetos', 'Comentarios'], 'Parámetros'),
          ord('Ordena: función flecha que duplica un número', 'JavaScript', 'const doble = (n) => n * 2', ['function', 'return', '+'], { code: true }),
          voz('🧩', 'Bloque de código reutilizable con nombre', ['function', 'a function', 'functions'], 'function'),
          mc('¿Qué devuelve una función de JavaScript sin return?', ['undefined', 'null', '0', 'false'], 'undefined'),
        ],
      },
      {
        title: 'Arrays',
        emoji: '📚',
        exercises: [
          mc('¿Qué imprime?', ['🍌', '🍎', '🍇', 'undefined'], '🍌', {
            display: 'const frutas = ["🍎", "🍌", "🍇"];\nconsole.log(frutas[1]);',
            code: true,
          }),
          mc('¿Qué método añade un elemento al final de un array?', ['push()', 'pop()', 'shift()', 'slice()'], 'push()'),
          ord('Ordena: quédate solo con los números positivos', 'JavaScript', ['nums.filter(', 'n', '=>', 'n', '>', '0', ')'], ['map(', '<', '+'], { code: true }),
          voz('📚', 'Lista ordenada de elementos', ['array', 'an array', 'arrays'], 'array'),
          mc('¿Qué índice tiene el primer elemento de un array?', ['0', '1', '-1', 'Depende'], '0'),
        ],
      },
      {
        title: 'Objetos',
        emoji: '🗂️',
        exercises: [
          mc('¿Cómo accedes al nombre?', ['user.nombre', 'user[nombre]', 'user->nombre', 'nombre.user'], 'user.nombre', {
            display: 'const user = { nombre: "Ana", edad: 30 };',
            code: true,
          }),
          mc('Un par «clave: valor» dentro de un objeto se llama…', ['Propiedad', 'Índice', 'Bucle', 'Argumento'], 'Propiedad'),
          ord('Ordena: un objeto con la propiedad edad', 'JavaScript', 'const p = { edad: 30 }', ['[', ']', '=>'], { code: true }),
          voz('🔑', 'Formato de texto con { } para intercambiar datos (siglas)', ['json', 'jason', 'j son'], 'JSON (se pronuncia «yei-son»)'),
          mc('¿Qué devuelve?', ['["a", "b"]', '[1, 2]', '2', '{a, b}'], '["a", "b"]', { display: 'Object.keys({ a: 1, b: 2 })', code: true }),
        ],
      },
      {
        title: 'Depuración',
        emoji: '🐛',
        exercises: [
          mc('¿Qué error tiene este código?', ['Reasigna una constante', 'Falta un punto y coma', 'Variable no definida', 'Ninguno'], 'Reasigna una constante', {
            display: 'const total = 10;\ntotal = 20;',
            code: true,
          }),
          mc('¿Para qué sirve console.log()?', ['Mostrar valores en la consola', 'Borrar errores', 'Guardar archivos', 'Compilar el código'], 'Mostrar valores en la consola'),
          ord('Ordena: captura un error', 'JavaScript', 'try { ... } catch ( e ) { ... }', ['if', 'throw', 'else'], { code: true }),
          voz('🐛', 'Un error en el código', ['bug', 'a bug', 'bugs'], 'bug'),
          mc('Un «breakpoint» sirve para…', ['Pausar la ejecución en una línea', 'Romper el programa', 'Terminar un bucle', 'Borrar código'], 'Pausar la ejecución en una línea'),
        ],
      },
    ]),
    unit('code', 'advanced', 'Nivel profesional', 'Asincronía, Big-O, recursión y Git', [
      {
        title: 'Asincronía',
        emoji: '⏳',
        exercises: [
          mc('¿En qué orden se imprime?', ['A, C, B', 'A, B, C', 'B, A, C', 'C, A, B'], 'A, C, B', {
            display: 'console.log("A");\nsetTimeout(() => console.log("B"), 0);\nconsole.log("C");',
            code: true,
          }),
          mc('Dentro de una función async, ¿qué palabra espera a una Promise?', ['await', 'async', 'then', 'yield'], 'await'),
          ord('Ordena: pide datos a una API', 'JavaScript', ['const', 'res', '=', 'await', 'fetch(url)'], ['async', 'then', '=>'], { code: true }),
          voz('🤝', 'Objeto que representa un valor que llegará en el futuro', ['promise', 'a promise', 'promises'], 'Promise'),
          mc('Promise.all([...]) …', ['Espera a que todas se resuelvan', 'Devuelve la primera que termine', 'Cancela todas', 'Las ejecuta en serie'], 'Espera a que todas se resuelvan'),
        ],
      },
      {
        title: 'Complejidad Big-O',
        emoji: '📈',
        exercises: [
          mc('Buscar elemento por elemento en un array desordenado es…', ['O(n)', 'O(1)', 'O(log n)', 'O(n²)'], 'O(n)'),
          mc('¿Qué complejidad tiene la búsqueda binaria?', ['O(log n)', 'O(n)', 'O(1)', 'O(n log n)'], 'O(log n)'),
          ord('Ordena de más rápida a más lenta', 'Complejidades', ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'], ['O(2ⁿ)'], { code: true }),
          voz('📈', 'Notación para medir la eficiencia de un algoritmo', ['big o', 'big o notation', 'bigo', 'big-o'], 'Big O'),
          mc('Dos bucles anidados sobre n elementos suelen ser…', ['O(n²)', 'O(n)', 'O(2n)', 'O(log n)'], 'O(n²)'),
        ],
      },
      {
        title: 'Recursión',
        emoji: '🪆',
        exercises: [
          mc('¿Qué devuelve f(3)?', ['6', '3', '9', '1'], '6', {
            display: 'function f(n) {\n  if (n === 0) return 1;\n  return n * f(n - 1);\n}',
            code: true,
          }),
          mc('La condición que detiene la recursión se llama…', ['Caso base', 'Caso límite', 'Bucle base', 'Return final'], 'Caso base'),
          ord('Ordena el caso base de Fibonacci', 'JavaScript', 'if ( n <= 1 ) return n', ['while', 'else', '>='], { code: true }),
          voz('🪆', 'Técnica en la que una función se llama a sí misma', ['recursion', 'recursive', 'recursive function'], 'recursion'),
          mc('Sin caso base, una recursión provoca…', ['Stack overflow', 'Un bucle for', 'Un valor null', 'Nada'], 'Stack overflow'),
        ],
      },
      {
        title: 'Git y buenas prácticas',
        emoji: '🌿',
        exercises: [
          mc('¿Qué comando guarda cambios en el historial local?', ['git commit', 'git push', 'git clone', 'git status'], 'git commit'),
          mc('¿Qué es una rama (branch)?', ['Una línea de desarrollo independiente', 'Una copia en la nube', 'Un archivo de configuración', 'Un error de fusión'], 'Una línea de desarrollo independiente'),
          ord('Ordena: crea una rama nueva y cámbiate a ella', 'Terminal', 'git switch -c feature', ['commit', 'push', 'merge'], { code: true }),
          voz('🌿', 'Unir los cambios de una rama con otra', ['merge', 'git merge', 'merging'], 'merge'),
          mc('El principio DRY significa…', ["Don't Repeat Yourself", 'Do Repeat Yourself', 'Debug Run Yield', 'Data Ready Yet'], "Don't Repeat Yourself"),
        ],
      },
    ]),
  ],
}

export const COURSES: Record<CourseId, Course> = { de: german, code: programming }

export const allLessons = (course: CourseId) => COURSES[course].units.flatMap((u) => u.lessons)

/** Busca un ejercicio por su id en cualquier curso. */
export function findExercise(id: string): Exercise | undefined {
  for (const c of Object.values(COURSES))
    for (const u of c.units) for (const l of u.lessons) for (const ex of l.exercises) if (ex.id === id) return ex
  return undefined
}
