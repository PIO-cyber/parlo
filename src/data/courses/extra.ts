// ── Unidades extra: más lecciones entre los niveles de Alemán, Inglés y Programación ──
import { match, mc, ord, unit, voz } from '../builders'

// ── 🇩🇪 ALEMÁN ─────────────────────────────────────────────────────────────
export const deBeginner2 = unit('de', 'beginner', 'En casa y en la calle', 'Comida, días, ropa y el cuerpo', [
  {
    title: 'La comida',
    emoji: '🍞',
    exercises: [
      mc('¿Cómo se dice 🍞 «pan»?', ['Brot', 'Käse', 'Milch', 'Kaffee'], 'Brot'),
      mc('¿Qué significa «Käse»?', ['🧀 Queso', '🥛 Leche', '🍞 Pan', '☕ Café'], '🧀 Queso', { display: 'Käse', speak: 'Käse' }),
      mc('¿Qué significa?', ['Quiero un café', 'Tengo un café', 'Bebo leche', 'No me gusta el café'], 'Quiero un café', {
        display: 'Ich möchte einen Kaffee',
        speak: 'Ich möchte einen Kaffee',
        why: '«Ich möchte…» es la forma educada de pedir algo: me gustaría / quiero.',
      }),
      ord('Traduce esta frase', 'Quiero agua, por favor', 'Ich möchte Wasser bitte', ['bin', 'hast']),
      voz('🥛', 'Leche', ['milch', 'die milch'], 'Milch'),
      match([['Brot', 'pan'], ['Käse', 'queso'], ['Milch', 'leche'], ['Kaffee', 'café']]),
    ],
  },
  {
    title: 'Los días',
    emoji: '📅',
    exercises: [
      mc('¿Cómo se dice «lunes»?', ['Montag', 'Dienstag', 'Freitag', 'Sonntag'], 'Montag', { why: 'Los días en alemán terminan casi todos en «-tag» (día).' }),
      mc('¿Qué día es «Freitag»?', ['Viernes', 'Martes', 'Domingo', 'Jueves'], 'Viernes', { display: 'Freitag', speak: 'Freitag' }),
      mc('¿Qué significa «heute»?', ['Hoy', 'Mañana', 'Ayer', 'Siempre'], 'Hoy', { display: 'heute', speak: 'heute' }),
      ord('Traduce esta frase', 'Hoy es lunes', 'Heute ist Montag', ['bin', 'Sonntag']),
      mc('¿Qué significa «morgen» en «Bis morgen!»?', ['Mañana', 'Hoy', 'Lunes', 'Noche'], 'Mañana', { why: '«Bis morgen!» = ¡Hasta mañana!' }),
      match([['Montag', 'lunes'], ['Dienstag', 'martes'], ['Freitag', 'viernes'], ['Sonntag', 'domingo']]),
    ],
  },
  {
    title: 'La ropa',
    emoji: '👕',
    exercises: [
      mc('¿Cómo se dice 👖 «pantalón»?', ['Hose', 'Jacke', 'Hemd', 'Schuhe'], 'Hose'),
      mc('¿Qué significa «Schuhe»?', ['👟 Zapatos', '🧥 Chaqueta', '👕 Camisa', '🧢 Gorra'], '👟 Zapatos', { display: 'Schuhe', speak: 'Schuhe' }),
      mc('¿Qué significa?', ['La chaqueta es azul', 'La camisa es roja', 'Tengo una chaqueta', 'La chaqueta es nueva'], 'La chaqueta es azul', {
        display: 'Die Jacke ist blau',
        speak: 'Die Jacke ist blau',
      }),
      ord('Traduce esta frase', 'La camisa es blanca', 'Das Hemd ist weiß', ['die', 'bin']),
      mc('Completa: «Ich trage ___ Hose.» (llevo un pantalón)', ['eine', 'ein', 'einen', 'der'], 'eine', { why: '«Hose» es femenino (die Hose), por eso «eine».' }),
      match([['Hose', 'pantalón'], ['Schuhe', 'zapatos'], ['Jacke', 'chaqueta'], ['Hemd', 'camisa']]),
    ],
  },
  {
    title: 'El cuerpo',
    emoji: '🖐️',
    exercises: [
      mc('¿Cómo se dice «cabeza»?', ['Kopf', 'Hand', 'Fuß', 'Auge'], 'Kopf'),
      mc('¿Qué significa «Hand»?', ['✋ Mano', '🦶 Pie', '👁️ Ojo', '👂 Oreja'], '✋ Mano', { display: 'Hand', speak: 'Hand' }),
      mc('¿Qué significa?', ['Me duele la cabeza', 'Tengo una cabeza', 'Mi cabeza es grande', 'Lávate la cabeza'], 'Me duele la cabeza', {
        display: 'Mir tut der Kopf weh',
        speak: 'Mir tut der Kopf weh',
      }),
      ord('Traduce esta frase', 'Tengo dos ojos', 'Ich habe zwei Augen', ['bin', 'Hand']),
      voz('🦶', 'Pie', ['fuß', 'fuss', 'der fuß'], 'Fuß'),
      match([['Kopf', 'cabeza'], ['Hand', 'mano'], ['Auge', 'ojo'], ['Fuß', 'pie']]),
    ],
  },
], 'beginner2')

export const deIntermediate2 = unit('de', 'intermediate', 'Planes y sentimientos', 'El tiempo, emociones, quedar y el médico', [
  {
    title: 'El tiempo',
    emoji: '☀️',
    exercises: [
      mc('¿Qué significa «Es regnet»?', ['Llueve', 'Hace sol', 'Hace frío', 'Nieva'], 'Llueve', { display: 'Es regnet', speak: 'Es regnet' }),
      mc('¿Cómo se dice «Hace frío»?', ['Es ist kalt', 'Es ist warm', 'Es ist sonnig', 'Es regnet'], 'Es ist kalt'),
      mc('¿Qué significa «sonnig»?', ['Soleado', 'Nublado', 'Lluvioso', 'Ventoso'], 'Soleado', { display: 'sonnig', speak: 'sonnig' }),
      ord('Traduce esta frase', 'Hoy hace calor', 'Heute ist es warm', ['kalt', 'bin']),
      mc('¿Qué preguntas para saber el tiempo?', ['Wie ist das Wetter?', 'Wie spät ist es?', 'Wo ist das Wetter?', 'Was kostet das?'], 'Wie ist das Wetter?'),
      match([['regnet', 'llueve'], ['kalt', 'frío'], ['warm', 'calor'], ['sonnig', 'soleado']]),
    ],
  },
  {
    title: 'Cómo me siento',
    emoji: '😊',
    exercises: [
      mc('¿Cómo se dice «Estoy cansado»?', ['Ich bin müde', 'Ich bin traurig', 'Ich habe Hunger', 'Ich bin glücklich'], 'Ich bin müde'),
      mc('¿Qué significa «glücklich»?', ['Feliz', 'Triste', 'Enfadado', 'Aburrido'], 'Feliz', { display: 'glücklich', speak: 'glücklich' }),
      mc('¿Qué significa «traurig»?', ['Triste', 'Feliz', 'Cansado', 'Nervioso'], 'Triste', { display: 'traurig', speak: 'traurig' }),
      ord('Traduce esta frase', 'Tengo hambre', 'Ich habe Hunger', ['bin', 'Durst'], { why: 'En alemán el hambre se «tiene», igual que en español: Ich habe Hunger.' }),
      voz('😠', 'Enfadado', ['wütend', 'sauer'], 'wütend'),
      match([['müde', 'cansado'], ['glücklich', 'feliz'], ['traurig', 'triste'], ['wütend', 'enfadado']]),
    ],
  },
  {
    title: 'Quedar con amigos',
    emoji: '🗓️',
    exercises: [
      mc('¿Qué significa?', ['¿Tienes tiempo mañana?', '¿Qué hora es mañana?', '¿Vienes hoy?', '¿Dónde estás mañana?'], '¿Tienes tiempo mañana?', {
        display: 'Hast du morgen Zeit?',
        speak: 'Hast du morgen Zeit?',
      }),
      mc('¿Cómo propones «¿Vamos al cine?»', ['Wollen wir ins Kino gehen?', 'Bist du im Kino?', 'Wo ist das Kino?', 'Ich gehe ins Kino.'], 'Wollen wir ins Kino gehen?'),
      mc('Completa: «Ich ___ heute nicht.» (hoy no puedo)', ['kann', 'will', 'bin', 'habe'], 'kann', { why: '«können» = poder. Con «ich»: ich kann.' }),
      ord('Traduce esta frase', 'Nos vemos a las ocho', 'Wir sehen uns um acht', ['bin', 'Kino']),
      mc('¿Qué respondes para aceptar con ganas?', ['Gerne!', 'Leider nicht.', 'Keine Ahnung.', 'Tschüss!'], 'Gerne!', { why: '«Gerne!» = ¡Con gusto! «Leider nicht» = Lamentablemente no.' }),
      match([['Zeit', 'tiempo'], ['Kino', 'cine'], ['gerne', 'con gusto'], ['leider', 'lamentablemente']]),
    ],
  },
  {
    title: 'En el médico',
    emoji: '🏥',
    exercises: [
      mc('¿Cómo se dice «médico»?', ['Arzt', 'Apotheke', 'Lehrer', 'Koch'], 'Arzt'),
      mc('¿Qué significa?', ['Tengo fiebre', 'Tengo frío', 'Estoy bien', 'Tengo sed'], 'Tengo fiebre', { display: 'Ich habe Fieber', speak: 'Ich habe Fieber' }),
      mc('¿Dónde compras medicinas?', ['In der Apotheke', 'Im Kino', 'In der Schule', 'Im Park'], 'In der Apotheke'),
      ord('Traduce esta frase', 'Estoy enfermo', 'Ich bin krank', ['habe', 'Arzt']),
      mc('El médico te dice «Gute Besserung!». Significa…', ['¡Que te mejores!', '¡Buen provecho!', '¡Buenas noches!', '¡Felicidades!'], '¡Que te mejores!'),
      match([['Arzt', 'médico'], ['Apotheke', 'farmacia'], ['krank', 'enfermo'], ['Fieber', 'fiebre']]),
    ],
  },
], 'intermediate2')

// ── 🇬🇧 INGLÉS ─────────────────────────────────────────────────────────────
export const enBeginner2 = unit('en', 'beginner', 'En casa y en la calle', 'Comida, días, ropa y el cuerpo', [
  {
    title: 'La comida',
    emoji: '🍞',
    exercises: [
      mc('¿Cómo se dice 🍞 «pan»?', ['bread', 'cheese', 'milk', 'coffee'], 'bread'),
      mc('¿Qué significa «cheese»?', ['🧀 Queso', '🥛 Leche', '🍞 Pan', '☕ Café'], '🧀 Queso', { display: 'cheese', speak: 'cheese' }),
      mc('¿Qué significa?', ['Quisiera un café', 'Tengo un café', 'Bebo leche', 'No me gusta el café'], 'Quisiera un café', {
        display: "I'd like a coffee",
        speak: "I'd like a coffee",
        why: "«I'd like…» (I would like) es la forma educada de pedir algo.",
      }),
      ord('Traduce esta frase', 'Agua, por favor', 'Water please', ['milk', 'thanks']),
      voz('🥛', 'Leche', ['milk'], 'milk'),
      match([['bread', 'pan'], ['cheese', 'queso'], ['milk', 'leche'], ['coffee', 'café']]),
    ],
  },
  {
    title: 'Los días',
    emoji: '📅',
    exercises: [
      mc('¿Cómo se dice «lunes»?', ['Monday', 'Tuesday', 'Friday', 'Sunday'], 'Monday', { why: 'En inglés los días se escriben siempre con mayúscula.' }),
      mc('¿Qué día es «Friday»?', ['Viernes', 'Martes', 'Domingo', 'Jueves'], 'Viernes', { display: 'Friday', speak: 'Friday' }),
      mc('¿Qué significa «today»?', ['Hoy', 'Mañana', 'Ayer', 'Siempre'], 'Hoy', { display: 'today', speak: 'today' }),
      ord('Traduce esta frase', 'Hoy es lunes', 'Today is Monday', ['are', 'Sunday']),
      mc('¿Qué significa «See you tomorrow!»?', ['¡Hasta mañana!', '¡Hasta luego!', '¡Buenas noches!', '¡Feliz lunes!'], '¡Hasta mañana!'),
      match([['Monday', 'lunes'], ['Tuesday', 'martes'], ['Friday', 'viernes'], ['Sunday', 'domingo']]),
    ],
  },
  {
    title: 'La ropa',
    emoji: '👕',
    exercises: [
      mc('¿Cómo se dice 👖 «pantalón»?', ['pants', 'jacket', 'shirt', 'shoes'], 'pants', { why: 'En Reino Unido también se dice «trousers».' }),
      mc('¿Qué significa «shoes»?', ['👟 Zapatos', '🧥 Chaqueta', '👕 Camisa', '🧢 Gorra'], '👟 Zapatos', { display: 'shoes', speak: 'shoes' }),
      mc('¿Qué significa?', ['La chaqueta es azul', 'La camisa es roja', 'Tengo una chaqueta', 'La chaqueta es nueva'], 'La chaqueta es azul', {
        display: 'The jacket is blue',
        speak: 'The jacket is blue',
      }),
      ord('Traduce esta frase', 'Una camisa roja', 'A red shirt', ['an', 'blue'], { why: 'En inglés el color va antes de la cosa: a red shirt.' }),
      mc('Completa: «I am ___ a jacket.» (llevo puesta una chaqueta)', ['wearing', 'carrying', 'having', 'doing'], 'wearing', { why: '«to wear» = llevar puesto.' }),
      match([['pants', 'pantalón'], ['shoes', 'zapatos'], ['jacket', 'chaqueta'], ['shirt', 'camisa']]),
    ],
  },
  {
    title: 'El cuerpo',
    emoji: '🖐️',
    exercises: [
      mc('¿Cómo se dice «cabeza»?', ['head', 'hand', 'foot', 'eye'], 'head'),
      mc('¿Qué significa «hand»?', ['✋ Mano', '🦶 Pie', '👁️ Ojo', '👂 Oreja'], '✋ Mano', { display: 'hand', speak: 'hand' }),
      mc('¿Qué significa?', ['Me duele la cabeza', 'Tengo una cabeza', 'Mi cabeza es grande', 'Lávate la cabeza'], 'Me duele la cabeza', {
        display: 'My head hurts',
        speak: 'My head hurts',
      }),
      ord('Traduce esta frase', 'Tengo dos ojos', 'I have two eyes', ['am', 'hand']),
      mc('El plural de «foot» (pie) es…', ['feet', 'foots', 'feets', 'foot'], 'feet', { why: 'Es irregular: one foot, two feet.' }),
      match([['head', 'cabeza'], ['hand', 'mano'], ['eye', 'ojo'], ['foot', 'pie']]),
    ],
  },
], 'beginner2')

export const enIntermediate2 = unit('en', 'intermediate', 'Planes y sentimientos', 'El tiempo, emociones, quedar y el médico', [
  {
    title: 'El tiempo',
    emoji: '☀️',
    exercises: [
      mc("¿Qué significa «It's raining»?", ['Está lloviendo', 'Hace sol', 'Hace frío', 'Está nevando'], 'Está lloviendo', { display: "It's raining", speak: "It's raining" }),
      mc('¿Cómo se dice «Hace frío»?', ["It's cold", "It's hot", "It's sunny", "It's raining"], "It's cold"),
      mc('¿Qué significa «sunny»?', ['Soleado', 'Nublado', 'Lluvioso', 'Ventoso'], 'Soleado', { display: 'sunny', speak: 'sunny' }),
      ord('Traduce esta frase', 'Hoy hace calor', 'It is hot today', ['cold', 'are']),
      mc('¿Cómo preguntas por el tiempo?', ["What's the weather like?", 'What time is it?', 'Where is the weather?', 'How much is it?'], "What's the weather like?"),
      match([['raining', 'lloviendo'], ['cold', 'frío'], ['hot', 'calor'], ['sunny', 'soleado']]),
    ],
  },
  {
    title: 'Cómo me siento',
    emoji: '😊',
    exercises: [
      mc('¿Cómo se dice «Estoy cansado»?', ["I'm tired", "I'm sad", "I'm hungry", "I'm happy"], "I'm tired"),
      mc('¿Qué significa «happy»?', ['Feliz', 'Triste', 'Enfadado', 'Aburrido'], 'Feliz', { display: 'happy', speak: 'happy' }),
      mc('¿Qué significa «sad»?', ['Triste', 'Feliz', 'Cansado', 'Nervioso'], 'Triste', { display: 'sad', speak: 'sad' }),
      ord('Traduce esta frase', 'Tengo hambre', 'I am hungry', ['have', 'thirsty'], { why: 'En inglés el hambre se «es»: I am hungry (no «I have hungry»).' }),
      voz('😠', 'Enfadado', ['angry', 'mad'], 'angry'),
      match([['tired', 'cansado'], ['happy', 'feliz'], ['sad', 'triste'], ['angry', 'enfadado']]),
    ],
  },
  {
    title: 'Quedar con amigos',
    emoji: '🗓️',
    exercises: [
      mc('¿Qué significa?', ['¿Estás libre mañana?', '¿Qué hora es mañana?', '¿Vienes hoy?', '¿Dónde estás mañana?'], '¿Estás libre mañana?', {
        display: 'Are you free tomorrow?',
        speak: 'Are you free tomorrow?',
      }),
      mc('¿Cómo propones «¿Vamos al cine?»', ["Let's go to the cinema!", 'Are you at the cinema?', 'Where is the cinema?', 'I go to cinema.'], "Let's go to the cinema!"),
      mc('Completa: «I ___ come today.» (hoy no puedo)', ["can't", "don't", "isn't", "won't be"], "can't", { why: "«can't» = no puedo." }),
      ord('Traduce esta frase', 'Nos vemos a las ocho', 'See you at eight', ['in', 'cinema']),
      mc('¿Qué respondes para aceptar con ganas?', ["Sure, I'd love to!", "Sorry, I can't.", 'No idea.', 'Goodbye!'], "Sure, I'd love to!"),
      match([['free', 'libre'], ['cinema', 'cine'], ['tomorrow', 'mañana'], ['sorry', 'lo siento']]),
    ],
  },
  {
    title: 'En el médico',
    emoji: '🏥',
    exercises: [
      mc('¿Cómo se dice «médico»?', ['doctor', 'pharmacy', 'teacher', 'cook'], 'doctor'),
      mc('¿Qué significa?', ['Tengo fiebre', 'Tengo frío', 'Estoy bien', 'Tengo sed'], 'Tengo fiebre', { display: 'I have a fever', speak: 'I have a fever' }),
      mc('¿Dónde compras medicinas?', ['At the pharmacy', 'At the cinema', 'At school', 'In the park'], 'At the pharmacy'),
      ord('Traduce esta frase', 'Estoy enfermo', 'I am sick', ['have', 'doctor']),
      mc('Te dicen «Get well soon!». Significa…', ['¡Que te mejores pronto!', '¡Buen provecho!', '¡Buenas noches!', '¡Felicidades!'], '¡Que te mejores pronto!'),
      match([['doctor', 'médico'], ['pharmacy', 'farmacia'], ['sick', 'enfermo'], ['fever', 'fiebre']]),
    ],
  },
], 'intermediate2')

// ── 💻 PROGRAMACIÓN ────────────────────────────────────────────────────────
export const codeBeginner2 = unit('code', 'beginner', 'Practica lo básico', 'Textos, comparaciones, if/else y listas', [
  {
    title: 'Textos',
    emoji: '🔤',
    exercises: [
      mc('¿Qué muestra este código?', ['Hola mundo', 'Holamundo', '"Hola" + " mundo"', 'Error'], 'Hola mundo', {
        display: 'console.log("Hola" + " mundo")',
        code: true,
        why: 'Con + se unen textos. El espacio está dentro de " mundo".',
      }),
      mc('¿Qué muestra este código?', ['4', '5', 'kiko', '"kiko"'], '4', { display: 'console.log("kiko".length)', code: true, why: '.length cuenta las letras: k-i-k-o = 4.' }),
      mc('¿Qué muestra este código?', ['HOLA', 'hola', 'Hola', 'Error'], 'HOLA', { display: 'console.log("hola".toUpperCase())', code: true }),
      mc('¿Qué muestra este código?', ['Tengo 10 años', 'Tengo ${edad} años', 'Tengo edad años', 'Error'], 'Tengo 10 años', {
        display: 'let edad = 10\nconsole.log(`Tengo ${edad} años`)',
        code: true,
        why: 'Con comillas invertidas ` ` puedes meter variables dentro del texto con ${ }.',
      }),
      ord('Arma el código que une «Ana» y «Kiko»', 'Unir textos', ['console.log(', '"Ana"', '+', '"Kiko"', ')'], ['-'], { code: true }),
    ],
  },
  {
    title: 'Comparar',
    emoji: '⚖️',
    exercises: [
      mc('¿Qué devuelve 5 === 5?', ['true', 'false', '5', 'Error'], 'true', { code: true, why: '=== pregunta si dos valores son iguales.' }),
      mc('¿Qué devuelve 3 !== 3?', ['false', 'true', '3', 'Error'], 'false', { code: true, why: '!== pregunta si son distintos. 3 y 3 no lo son.' }),
      mc('¿Qué devuelve 10 >= 10?', ['true', 'false'], 'true', { code: true, why: '>= es «mayor o igual».' }),
      mc('¿Qué devuelve true && false?', ['false', 'true'], 'false', { code: true, why: '&& (y) solo es true si los dos lo son.' }),
      mc('¿Qué devuelve true || false?', ['true', 'false'], 'true', { code: true, why: '|| (o) es true si al menos uno lo es.' }),
    ],
  },
  {
    title: 'Si no… (if / else)',
    emoji: '🔀',
    exercises: [
      mc('¿Qué muestra este código?', ['Abrígate', 'Hace calor', 'Nada', 'Error'], 'Abrígate', {
        display: 'let temp = 5\nif (temp < 10) {\n  console.log("Abrígate")\n} else {\n  console.log("Hace calor")\n}',
        code: true,
      }),
      mc('¿Y si temp vale 25?', ['Hace calor', 'Abrígate', 'Las dos', 'Nada'], 'Hace calor', {
        display: 'let temp = 25\nif (temp < 10) {\n  console.log("Abrígate")\n} else {\n  console.log("Hace calor")\n}',
        code: true,
        why: 'Si la condición es false, se ejecuta lo de else.',
      }),
      mc('else se ejecuta cuando…', ['La condición del if es falsa', 'La condición es verdadera', 'Siempre', 'Nunca'], 'La condición del if es falsa'),
      mc('¿Qué muestra este código?', ['Aprobado', 'Suspenso', 'Nada', 'Error'], 'Aprobado', {
        display: 'let nota = 7\nif (nota >= 5) {\n  console.log("Aprobado")\n} else {\n  console.log("Suspenso")\n}',
        code: true,
      }),
      ord('Arma la condición «si edad es mayor que 17»', 'if', ['if', '(edad', '>', '17)'], ['<', 'else'], { code: true }),
    ],
  },
  {
    title: 'Listas',
    emoji: '📋',
    exercises: [
      mc('¿Qué muestra este código?', ['manzana', 'pera', 'uva', 'Error'], 'manzana', {
        display: 'let frutas = ["manzana", "pera", "uva"]\nconsole.log(frutas[0])',
        code: true,
        why: 'Las listas empiezan a contar en 0: frutas[0] es la primera.',
      }),
      mc('¿Cuántos elementos tiene la lista?', ['3', '2', '4', '0'], '3', { display: 'let colores = ["rojo", "azul", "verde"]\nconsole.log(colores.length)', code: true }),
      mc('¿Qué hace push?', ['Añade un elemento al final', 'Borra el primero', 'Ordena la lista', 'Vacía la lista'], 'Añade un elemento al final', { display: 'frutas.push("kiwi")', code: true }),
      mc('¿Qué muestra este código?', ['uva', 'pera', 'manzana', 'undefined'], 'uva', {
        display: 'let frutas = ["manzana", "pera", "uva"]\nconsole.log(frutas[2])',
        code: true,
      }),
      mc('Para guardar muchos datos en orden usamos…', ['Un array (lista)', 'Un solo número', 'Un comentario', 'Un if'], 'Un array (lista)'),
    ],
  },
], 'beginner2')

export const codeIntermediate2 = unit('code', 'intermediate', 'Programas útiles', 'return, objetos, recorrer listas y errores', [
  {
    title: 'Funciones que devuelven',
    emoji: '↩️',
    exercises: [
      mc('¿Qué muestra este código?', ['7', '34', 'sumar', 'undefined'], '7', {
        display: 'function sumar(a, b) {\n  return a + b\n}\nconsole.log(sumar(3, 4))',
        code: true,
        why: 'return devuelve el resultado a quien llamó a la función.',
      }),
      mc('¿Qué muestra este código?', ['undefined', '10', '5', 'Error'], 'undefined', {
        display: 'function doble(n) {\n  n * 2\n}\nconsole.log(doble(5))',
        code: true,
        why: 'Sin return la función no devuelve nada: undefined.',
      }),
      mc('¿Qué muestra este código?', ['¡Hola, Ana!', 'Hola', 'saludo', 'Error'], '¡Hola, Ana!', {
        display: 'const saludo = (nombre) => `¡Hola, ${nombre}!`\nconsole.log(saludo("Ana"))',
        code: true,
        why: 'Una función flecha de una sola línea devuelve su resultado sin escribir return.',
      }),
      mc('Después de return, el resto de la función…', ['No se ejecuta', 'Se ejecuta igual', 'Se repite', 'Da error'], 'No se ejecuta'),
      ord('Arma la función que devuelve el cuadrado', 'cuadrado', ['function', 'cuadrado(n)', '{', 'return', 'n', '*', 'n', '}'], ['+'], { code: true }),
    ],
  },
  {
    title: 'Objetos',
    emoji: '🗂️',
    exercises: [
      mc('¿Qué muestra este código?', ['Kiko', 'nombre', 'zorro', 'Error'], 'Kiko', {
        display: 'const mascota = { nombre: "Kiko", tipo: "zorro" }\nconsole.log(mascota.nombre)',
        code: true,
      }),
      mc('¿Cómo cambias la edad a 3?', ['mascota.edad = 3', 'mascota(edad) = 3', 'edad.mascota = 3', 'mascota = 3'], 'mascota.edad = 3', { code: true }),
      mc('¿Qué muestra este código?', ['undefined', 'Kiko', 'null', 'Error'], 'undefined', {
        display: 'const mascota = { nombre: "Kiko" }\nconsole.log(mascota.color)',
        code: true,
        why: 'Pedir una propiedad que no existe da undefined.',
      }),
      mc('Un objeto guarda datos como…', ['Pares clave: valor', 'Solo números', 'Una lista ordenada', 'Texto suelto'], 'Pares clave: valor'),
      mc('¿Qué muestra este código?', ['2', '1', '3', 'Error'], '2', {
        display: 'const user = { nombre: "Ana", edad: 12 }\nconsole.log(Object.keys(user).length)',
        code: true,
        why: 'Object.keys da la lista de claves: ["nombre", "edad"].',
      }),
    ],
  },
  {
    title: 'Recorrer listas',
    emoji: '🔄',
    exercises: [
      mc('¿Cuántas veces se ejecuta console.log?', ['3', '1', '0', '2'], '3', {
        display: 'for (const fruta of ["a", "b", "c"]) {\n  console.log(fruta)\n}',
        code: true,
        why: 'for…of da una vuelta por cada elemento.',
      }),
      mc('¿Qué devuelve este map?', ['[2, 4, 6]', '[1, 2, 3]', '6', '[3, 4, 5]'], '[2, 4, 6]', { display: '[1, 2, 3].map((n) => n * 2)', code: true }),
      mc('¿Qué devuelve este filter?', ['[4, 6]', '[1, 4, 6]', '[1]', '[true, false]'], '[4, 6]', {
        display: '[1, 4, 6].filter((n) => n > 3)',
        code: true,
        why: 'filter se queda solo con los que cumplen la condición.',
      }),
      mc('¿Qué devuelve este código?', ['10', '[1, 2, 3, 4]', '4', '1234'], '10', {
        display: '[1, 2, 3, 4].reduce((suma, n) => suma + n, 0)',
        code: true,
        why: 'reduce acumula: 0+1+2+3+4 = 10.',
      }),
      mc('Para transformar cada elemento de una lista usas…', ['map', 'filter', 'push', 'length'], 'map'),
    ],
  },
  {
    title: 'Cazar errores',
    emoji: '🐞',
    exercises: [
      mc('¿Qué falla en este código?', ['Falta cerrar el paréntesis', 'Sobran comillas', 'console no existe', 'Nada'], 'Falta cerrar el paréntesis', {
        display: 'console.log("Hola"',
        code: true,
      }),
      mc('¿Qué falla?', ['«nombr» está mal escrito', 'Falta un número', 'let no existe', 'Nada'], '«nombr» está mal escrito', {
        display: 'let nombre = "Ana"\nconsole.log(nombr)',
        code: true,
        why: 'JavaScript diferencia cada letra: nombr no existe (ReferenceError).',
      }),
      mc('¿Por qué este bucle nunca termina?', ['i nunca cambia', 'Falta console.log', 'i empieza en 0', 'Es muy corto'], 'i nunca cambia', {
        display: 'let i = 0\nwhile (i < 3) {\n  console.log(i)\n}',
        code: true,
        why: 'Falta i++ dentro del bucle: la condición siempre es true.',
      }),
      mc('¿Qué falla?', ['No se puede cambiar una const', 'Falta punto y coma', 'El 5 va entre comillas', 'Nada'], 'No se puede cambiar una const', {
        display: 'const total = 5\ntotal = 6',
        code: true,
        why: 'const es para valores que no cambian; usa let si vas a cambiarlo.',
      }),
      mc('Para ver qué vale una variable mientras buscas un error, usas…', ['console.log', 'alert de colores', 'delete', 'return'], 'console.log'),
    ],
  },
], 'intermediate2')
