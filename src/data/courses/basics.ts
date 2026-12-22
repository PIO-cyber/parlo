// ── 🌱 «Lo más básico»: la primera unidad de cada curso, para quien empieza de cero ──
import { mc, ord, START_FEN, tab, unit } from '../builders'

const SUB = 'Para empezar desde cero, sin saber nada'

export const enBasics = unit('en', 'beginner', 'Lo más básico', SUB, [
  {
    title: 'Hola y adiós',
    emoji: '🌱',
    exercises: [
      mc('¿Cómo se dice «Hola» en inglés?', ['Hello', 'Bye', 'Yes', 'No'], 'Hello', { speak: 'Hello', why: '«Hello» (se pronuncia «jelóu») es hola.' }),
      mc('¿Cómo se dice «Adiós»?', ['Goodbye', 'Hello', 'Please', 'Water'], 'Goodbye', { speak: 'Goodbye' }),
      mc('¿Qué significa «Yes»?', ['Sí', 'No', 'Hola', 'Gracias'], 'Sí', { display: 'Yes', speak: 'Yes' }),
      mc('¿Qué significa «Hi»?', ['Hola', 'Adiós', 'Perdón', 'Casa'], 'Hola', { display: 'Hi', speak: 'Hi', why: '«Hi» es una forma corta y amistosa de decir hola.' }),
      ord('Traduce: «Hola, adiós»', 'Hola, adiós', 'Hello goodbye', ['yes', 'no']),
    ],
  },
  {
    title: 'Por favor y gracias',
    emoji: '🙏',
    exercises: [
      mc('¿Cómo se dice «Gracias»?', ['Thank you', 'Please', 'Sorry', 'Hello'], 'Thank you', { speak: 'Thank you' }),
      mc('¿Cómo se dice «Por favor»?', ['Please', 'Thank you', 'Goodbye', 'Yes'], 'Please', { speak: 'Please' }),
      mc('¿Qué significa «Sorry»?', ['Perdón', 'Gracias', 'Hola', 'Sí'], 'Perdón', { display: 'Sorry', speak: 'Sorry' }),
      mc('¿Qué significa «No»?', ['No', 'Sí', 'Agua', 'Perro'], 'No', { display: 'No', speak: 'No', why: '¡Esta es fácil! «No» se escribe igual en inglés.' }),
      ord('Traduce: «Sí, por favor»', 'Sí, por favor', 'Yes please', ['no', 'hello']),
    ],
  },
  {
    title: 'Cosas de cada día',
    emoji: '🍎',
    exercises: [
      mc('¿Cómo se dice 🍎 «manzana»?', ['apple', 'dog', 'water', 'house'], 'apple', { speak: 'apple' }),
      mc('¿Cómo se dice 🐶 «perro»?', ['dog', 'cat', 'apple', 'book'], 'dog', { speak: 'dog' }),
      mc('¿Cómo se dice 🐱 «gato»?', ['cat', 'dog', 'car', 'house'], 'cat', { speak: 'cat' }),
      mc('¿Qué es «water»?', ['💧 Agua', '🏠 Casa', '🐶 Perro', '🍎 Manzana'], '💧 Agua', { display: 'water', speak: 'water' }),
      mc('¿Qué es «house»?', ['🏠 Casa', '🐱 Gato', '💧 Agua', '📖 Libro'], '🏠 Casa', { display: 'house', speak: 'house' }),
    ],
  },
], 'basics')

export const deBasics = unit('de', 'beginner', 'Lo más básico', SUB, [
  {
    title: 'Hola y adiós',
    emoji: '🌱',
    exercises: [
      mc('¿Cómo se dice «Hola» en alemán?', ['Hallo', 'Tschüss', 'Ja', 'Nein'], 'Hallo', { speak: 'Hallo', why: '«Hallo» se parece mucho al español: hola.' }),
      mc('¿Cómo se dice «Adiós» (informal)?', ['Tschüss', 'Hallo', 'Bitte', 'Wasser'], 'Tschüss', { speak: 'Tschüss' }),
      mc('¿Qué significa «Ja»?', ['Sí', 'No', 'Hola', 'Gracias'], 'Sí', { display: 'Ja', speak: 'Ja', why: '«Ja» se pronuncia «ia» y significa sí.' }),
      mc('¿Qué significa «Nein»?', ['No', 'Sí', 'Adiós', 'Casa'], 'No', { display: 'Nein', speak: 'Nein' }),
      ord('Traduce: «Hola, adiós»', 'Hola, adiós', 'Hallo Tschüss', ['Ja', 'Nein']),
    ],
  },
  {
    title: 'Por favor y gracias',
    emoji: '🙏',
    exercises: [
      mc('¿Cómo se dice «Gracias»?', ['Danke', 'Bitte', 'Hallo', 'Nein'], 'Danke', { speak: 'Danke' }),
      mc('¿Cómo se dice «Por favor»?', ['Bitte', 'Danke', 'Tschüss', 'Ja'], 'Bitte', { speak: 'Bitte' }),
      mc('¿Qué significa «Entschuldigung»?', ['Perdón', 'Gracias', 'Hola', 'Sí'], 'Perdón', { display: 'Entschuldigung', speak: 'Entschuldigung' }),
      mc('Alguien te dice «Danke». ¿Qué respondes («de nada»)?', ['Bitte', 'Nein', 'Tschüss', 'Hallo'], 'Bitte', { why: '«Bitte» sirve para «por favor» y también para «de nada».' }),
      ord('Traduce: «Sí, por favor»', 'Sí, por favor', 'Ja bitte', ['Nein', 'Danke']),
    ],
  },
  {
    title: 'Cosas de cada día',
    emoji: '🍎',
    exercises: [
      mc('¿Cómo se dice 🍎 «manzana»?', ['Apfel', 'Hund', 'Wasser', 'Haus'], 'Apfel', { speak: 'Apfel' }),
      mc('¿Cómo se dice 🐶 «perro»?', ['Hund', 'Katze', 'Apfel', 'Buch'], 'Hund', { speak: 'Hund' }),
      mc('¿Cómo se dice 🐱 «gato»?', ['Katze', 'Hund', 'Auto', 'Haus'], 'Katze', { speak: 'Katze' }),
      mc('¿Qué es «Wasser»?', ['💧 Agua', '🏠 Casa', '🐶 Perro', '🍎 Manzana'], '💧 Agua', { display: 'Wasser', speak: 'Wasser' }),
      mc('¿Qué es «Haus»?', ['🏠 Casa', '🐱 Gato', '💧 Agua', '📖 Libro'], '🏠 Casa', { display: 'Haus', speak: 'Haus', why: 'En alemán los sustantivos se escriben con mayúscula: das Haus.' }),
    ],
  },
], 'basics')

export const codeBasics = unit('code', 'beginner', 'Lo más básico', SUB, [
  {
    title: '¿Qué es programar?',
    emoji: '🌱',
    exercises: [
      mc('Un programa es…', ['Una lista de instrucciones para la computadora', 'Un tipo de pantalla', 'Un cable', 'Un videojuego siempre'], 'Una lista de instrucciones para la computadora', {
        why: 'Programar es darle a la computadora pasos muy claros, como una receta.',
      }),
      mc('¿Quién sigue las instrucciones de un programa?', ['La computadora', 'El teclado', 'El ratón', 'Nadie'], 'La computadora'),
      mc('Al texto que escribimos para programar lo llamamos…', ['Código', 'Dibujo', 'Correo', 'Archivo de música'], 'Código'),
      ord('Como una computadora, ordena los pasos para lavarte los dientes', 'Pasos', ['Cepillo', 'Pasta', 'Cepillar', 'Enjuagar'], ['Dormir'], {
        why: 'Las computadoras hacen los pasos en el orden exacto en que se los das.',
      }),
      mc('Si le das un paso en el orden equivocado, la computadora…', ['Lo hace igual, en ese orden', 'Lo corrige sola', 'Se apaga', 'Te pregunta'], 'Lo hace igual, en ese orden'),
    ],
  },
  {
    title: 'Tu primer «Hola»',
    emoji: '👋',
    exercises: [
      mc('¿Qué muestra este código en pantalla?', ['Hola', 'console', 'log', 'Nada'], 'Hola', {
        display: 'console.log("Hola")',
        code: true,
        why: 'console.log( ) muestra en pantalla lo que pongas dentro.',
      }),
      mc('¿Qué orden sirve para mostrar un mensaje?', ['console.log', 'mostrar.ya', 'print.screen', 'hola()'], 'console.log', { code: true }),
      mc('¿Qué muestra este código?', ['Me llamo Kiko', '"Me llamo Kiko"', 'console.log', 'Error'], 'Me llamo Kiko', {
        display: 'console.log("Me llamo Kiko")',
        code: true,
        why: 'Las comillas solo marcan dónde empieza y termina el texto: no se muestran.',
      }),
      mc('Para escribir un texto en el código lo ponemos entre…', ['Comillas " "', 'Números', 'Puntos', 'Nada'], 'Comillas " "'),
      ord('Arma el código que muestra «Hola»', 'Muestra Hola', ['console.log(', '"Hola"', ')'], ['print'], { code: true }),
    ],
  },
  {
    title: 'Números y cuentas',
    emoji: '🧮',
    exercises: [
      mc('¿Qué muestra este código?', ['5', '23', '2 + 3', 'Error'], '5', { display: 'console.log(2 + 3)', code: true, why: 'Sin comillas, la computadora hace la cuenta: 2 + 3 = 5.' }),
      mc('¿Qué muestra este código?', ['6', '14', '10 - 4', '4'], '6', { display: 'console.log(10 - 4)', code: true }),
      mc('En programación, ¿qué símbolo se usa para multiplicar?', ['*', 'x', '+', '#'], '*', { why: 'Se usa el asterisco * porque la x es una letra.' }),
      mc('¿Qué muestra este código?', ['8', '6', '42', '2 * 4'], '8', { display: 'console.log(2 * 4)', code: true }),
      mc('¿Y este? (fíjate en las comillas)', ['2 + 3', '5', 'Error', '23'], '2 + 3', {
        display: 'console.log("2 + 3")',
        code: true,
        why: 'Entre comillas es solo texto: se muestra tal cual, sin hacer la cuenta.',
      }),
    ],
  },
], 'basics')

export const chessBasics = unit('chess', 'beginner', 'Lo más básico', SUB, [
  {
    title: '¿Qué es el ajedrez?',
    emoji: '🌱',
    exercises: [
      mc('¿Cuántos jugadores tiene una partida de ajedrez?', ['2', '1', '4', '6'], '2'),
      mc('¿De qué colores son los dos equipos?', ['Blancas y negras', 'Rojas y azules', 'Verdes y amarillas', 'Todas iguales'], 'Blancas y negras'),
      mc('¿Quién mueve primero?', ['Las blancas', 'Las negras', 'Quien quiera', 'El más joven'], 'Las blancas'),
      mc('¿Cómo se gana?', ['Atrapando al rey rival (jaque mate)', 'Comiendo todas las piezas', 'Llegando al otro lado', 'Moviendo más rápido'], 'Atrapando al rey rival (jaque mate)', {
        why: 'No hace falta comer todo: gana quien atrapa al rey para que no pueda escapar.',
      }),
      mc('En tu turno, ¿cuántas piezas mueves?', ['Una', 'Dos', 'Todas las que quieras', 'Ninguna'], 'Una'),
    ],
  },
  {
    title: 'Las piezas',
    emoji: '♞',
    exercises: [
      mc('¿Cómo se llama esta pieza?', ['Rey', 'Dama', 'Torre', 'Peón'], 'Rey', { display: '♔', why: 'El rey lleva una cruz en la cabeza. Es la pieza más importante.' }),
      mc('¿Cómo se llama esta pieza?', ['Dama', 'Rey', 'Alfil', 'Caballo'], 'Dama', { display: '♕', why: 'La dama (o reina) lleva corona con puntas.' }),
      mc('¿Cómo se llama esta pieza?', ['Torre', 'Peón', 'Rey', 'Alfil'], 'Torre', { display: '♖' }),
      mc('¿Cómo se llama esta pieza?', ['Caballo', 'Torre', 'Dama', 'Peón'], 'Caballo', { display: '♘' }),
      mc('¿Cómo se llama esta pieza?', ['Peón', 'Alfil', 'Rey', 'Torre'], 'Peón', { display: '♙', why: 'Los peones son las piezas más pequeñas: cada jugador tiene 8.' }),
    ],
  },
  {
    title: 'Mira el tablero',
    emoji: '🏁',
    exercises: [
      mc('Las casillas del tablero son…', ['Claras y oscuras, alternadas', 'Todas blancas', 'De muchos colores', 'Redondas'], 'Claras y oscuras, alternadas'),
      mc('¿Cuántas piezas tiene cada jugador al empezar?', ['16', '8', '10', '32'], '16', { why: '8 peones + 2 torres + 2 caballos + 2 alfiles + dama + rey = 16.' }),
      tab('Toca al rey blanco', START_FEN, 'square', ['e1'], 'El rey blanco empieza en el centro de la fila de abajo, junto a la dama.'),
      tab('Toca una torre blanca', START_FEN, 'square', ['a1', 'h1'], 'Las torres empiezan en las esquinas.'),
      tab('Toca un caballo negro', START_FEN, 'square', ['b8', 'g8'], 'Los caballos negros están arriba, al lado de las torres.'),
    ],
  },
], 'basics')
