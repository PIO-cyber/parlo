// ── 🌱 «Lo más básico»: la primera unidad de cada curso, para quien empieza de cero ──
import { match, mc, ord, START_FEN, tab, unit } from '../builders'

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
      match([['Hello', 'Hola'], ['Goodbye', 'Adiós'], ['Yes', 'Sí'], ['No', 'No']]),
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
      match([['Thank you', 'Gracias'], ['Please', 'Por favor'], ['Sorry', 'Perdón'], ['Yes', 'Sí']]),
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
      match([['apple', 'manzana'], ['dog', 'perro'], ['cat', 'gato'], ['water', 'agua']]),
    ],
  },
  {
    title: 'Colores',
    emoji: '🎨',
    exercises: [
      mc('¿Cómo se dice 🔴 «rojo»?', ['red', 'blue', 'green', 'yellow'], 'red', { speak: 'red' }),
      mc('¿Cómo se dice 🔵 «azul»?', ['blue', 'red', 'yellow', 'black'], 'blue', { speak: 'blue' }),
      mc('¿Qué color es «green»?', ['🟢 Verde', '🔴 Rojo', '🟡 Amarillo', '⚫ Negro'], '🟢 Verde', { display: 'green', speak: 'green' }),
      mc('¿Qué color es «yellow»?', ['🟡 Amarillo', '🔵 Azul', '🟢 Verde', '🔴 Rojo'], '🟡 Amarillo', { display: 'yellow', speak: 'yellow' }),
      mc('¿Cómo se dice ⚫ «negro»?', ['black', 'green', 'red', 'blue'], 'black', { speak: 'black' }),
      match([['red', 'rojo'], ['blue', 'azul'], ['green', 'verde'], ['yellow', 'amarillo']]),
    ],
  },
  {
    title: 'Números del 1 al 5',
    emoji: '🔢',
    exercises: [
      mc('¿Cómo se dice 1️⃣ «uno»?', ['one', 'two', 'three', 'five'], 'one', { speak: 'one' }),
      mc('¿Cómo se dice 2️⃣ «dos»?', ['two', 'one', 'four', 'three'], 'two', { speak: 'two' }),
      mc('¿Qué número es «three»?', ['3', '2', '5', '4'], '3', { display: 'three', speak: 'three' }),
      mc('¿Qué número es «four»?', ['4', '1', '3', '5'], '4', { display: 'four', speak: 'four' }),
      mc('¿Cómo se dice 5️⃣ «cinco»?', ['five', 'four', 'two', 'one'], 'five', { speak: 'five' }),
      match([['one', 'uno'], ['two', 'dos'], ['three', 'tres'], ['four', 'cuatro']]),
    ],
  },
  {
    title: 'Mi familia',
    emoji: '👨‍👩‍👧',
    exercises: [
      mc('¿Cómo se dice 👩 «mamá / madre»?', ['mother', 'father', 'brother', 'sister'], 'mother', { speak: 'mother' }),
      mc('¿Cómo se dice 👨 «papá / padre»?', ['father', 'mother', 'sister', 'friend'], 'father', { speak: 'father' }),
      mc('¿Qué significa «brother»?', ['👦 Hermano', '👧 Hermana', '👨 Padre', '🧑 Amigo'], '👦 Hermano', { display: 'brother', speak: 'brother' }),
      mc('¿Qué significa «sister»?', ['👧 Hermana', '👩 Madre', '👦 Hermano', '🧑 Amigo'], '👧 Hermana', { display: 'sister', speak: 'sister' }),
      mc('¿Cómo se dice 🧑 «amigo»?', ['friend', 'brother', 'father', 'mother'], 'friend', { speak: 'friend' }),
      match([['mother', 'madre'], ['father', 'padre'], ['brother', 'hermano'], ['sister', 'hermana']]),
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
      match([['Hallo', 'Hola'], ['Tschüss', 'Adiós'], ['Ja', 'Sí'], ['Nein', 'No']]),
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
      match([['Danke', 'Gracias'], ['Bitte', 'Por favor'], ['Entschuldigung', 'Perdón'], ['Ja', 'Sí']]),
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
      match([['Apfel', 'manzana'], ['Hund', 'perro'], ['Katze', 'gato'], ['Wasser', 'agua']]),
    ],
  },
  {
    title: 'Colores',
    emoji: '🎨',
    exercises: [
      mc('¿Cómo se dice 🔴 «rojo»?', ['rot', 'blau', 'grün', 'gelb'], 'rot', { speak: 'rot' }),
      mc('¿Cómo se dice 🔵 «azul»?', ['blau', 'rot', 'gelb', 'schwarz'], 'blau', { speak: 'blau' }),
      mc('¿Qué color es «grün»?', ['🟢 Verde', '🔴 Rojo', '🟡 Amarillo', '⚫ Negro'], '🟢 Verde', { display: 'grün', speak: 'grün' }),
      mc('¿Qué color es «gelb»?', ['🟡 Amarillo', '🔵 Azul', '🟢 Verde', '🔴 Rojo'], '🟡 Amarillo', { display: 'gelb', speak: 'gelb' }),
      mc('¿Cómo se dice ⚫ «negro»?', ['schwarz', 'grün', 'rot', 'blau'], 'schwarz', { speak: 'schwarz' }),
      match([['rot', 'rojo'], ['blau', 'azul'], ['grün', 'verde'], ['gelb', 'amarillo']]),
    ],
  },
  {
    title: 'Números del 1 al 5',
    emoji: '🔢',
    exercises: [
      mc('¿Cómo se dice 1️⃣ «uno»?', ['eins', 'zwei', 'drei', 'fünf'], 'eins', { speak: 'eins' }),
      mc('¿Cómo se dice 2️⃣ «dos»?', ['zwei', 'eins', 'vier', 'drei'], 'zwei', { speak: 'zwei' }),
      mc('¿Qué número es «drei»?', ['3', '2', '5', '4'], '3', { display: 'drei', speak: 'drei' }),
      mc('¿Qué número es «vier»?', ['4', '1', '3', '5'], '4', { display: 'vier', speak: 'vier' }),
      mc('¿Cómo se dice 5️⃣ «cinco»?', ['fünf', 'vier', 'zwei', 'eins'], 'fünf', { speak: 'fünf' }),
      match([['eins', 'uno'], ['zwei', 'dos'], ['drei', 'tres'], ['vier', 'cuatro']]),
    ],
  },
  {
    title: 'Mi familia',
    emoji: '👨‍👩‍👧',
    exercises: [
      mc('¿Cómo se dice 👩 «mamá / madre»?', ['Mutter', 'Vater', 'Bruder', 'Schwester'], 'Mutter', { speak: 'Mutter' }),
      mc('¿Cómo se dice 👨 «papá / padre»?', ['Vater', 'Mutter', 'Schwester', 'Freund'], 'Vater', { speak: 'Vater' }),
      mc('¿Qué significa «Bruder»?', ['👦 Hermano', '👧 Hermana', '👨 Padre', '🧑 Amigo'], '👦 Hermano', { display: 'Bruder', speak: 'Bruder' }),
      mc('¿Qué significa «Schwester»?', ['👧 Hermana', '👩 Madre', '👦 Hermano', '🧑 Amigo'], '👧 Hermana', { display: 'Schwester', speak: 'Schwester' }),
      mc('¿Cómo se dice 🧑 «amigo»?', ['Freund', 'Bruder', 'Vater', 'Mutter'], 'Freund', { speak: 'Freund' }),
      match([['Mutter', 'madre'], ['Vater', 'padre'], ['Bruder', 'hermano'], ['Schwester', 'hermana']]),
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
  {
    title: 'Variables: cajas con nombre',
    emoji: '📦',
    exercises: [
      mc('Una variable es como…', ['Una caja con nombre donde guardas un dato', 'Un error', 'Una pantalla', 'Un cable'], 'Una caja con nombre donde guardas un dato'),
      mc('En este código, ¿cómo se llama la caja?', ['nombre', 'let', 'Ana', '='], 'nombre', { display: 'let nombre = "Ana"', code: true, why: 'let crea la caja, nombre es su etiqueta y "Ana" lo que guardas dentro.' }),
      mc('¿Qué guarda la caja «edad»?', ['10', 'edad', 'let', 'Nada'], '10', { display: 'let edad = 10', code: true }),
      mc('¿Qué muestra este código?', ['Kiko', 'mascota', '"Kiko"', 'Error'], 'Kiko', { display: 'let mascota = "Kiko"\nconsole.log(mascota)', code: true, why: 'Al escribir el nombre de la caja, la computadora usa lo que hay dentro.' }),
      ord('Arma el código: guarda 5 en la caja «puntos»', 'Guardar 5', ['let', 'puntos', '=', '5'], ['console'], { code: true }),
    ],
  },
  {
    title: 'Sí o no',
    emoji: '✅',
    exercises: [
      mc('En programación, «verdadero» se escribe…', ['true', 'yes', 'si', 'ok'], 'true', { code: true }),
      mc('Y «falso» se escribe…', ['false', 'no', 'mal', 'off'], 'false', { code: true }),
      mc('¿5 es mayor que 3? (5 > 3)', ['true', 'false'], 'true', { code: true }),
      mc('¿2 es mayor que 8? (2 > 8)', ['false', 'true'], 'false', { code: true }),
      mc('if sirve para…', ['Hacer algo solo si se cumple una condición', 'Repetir para siempre', 'Borrar el programa', 'Mostrar colores'], 'Hacer algo solo si se cumple una condición', { why: '«if» en inglés significa «si»: si llueve, lleva paraguas.' }),
    ],
  },
  {
    title: 'Repetir',
    emoji: '🔁',
    exercises: [
      mc('Para no escribir 100 veces lo mismo, usamos un…', ['Bucle', 'Comentario', 'Error', 'Texto'], 'Bucle', { why: 'Un bucle repite instrucciones las veces que quieras.' }),
      mc('Si un bucle repite «aplaudir» 3 veces, ¿cuántas veces aplaudes?', ['3', '1', '0', 'Para siempre'], '3'),
      mc('¿Cuál de estas cosas de la vida real es un bucle?', ['Dar 10 vueltas a la pista', 'Abrir una puerta una vez', 'Decir hola', 'Comer una manzana'], 'Dar 10 vueltas a la pista'),
      mc('¿Cuántas veces dice «Hola» este código?', ['3', '1', '2', 'Ninguna'], '3', { display: 'for (let i = 0; i < 3; i++) {\n  console.log("Hola")\n}', code: true, why: 'i vale 0, 1 y 2: tres vueltas.' }),
      mc('Un bucle que nunca termina se llama…', ['Bucle infinito', 'Bucle feliz', 'Bucle corto', 'Variable'], 'Bucle infinito'),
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
  {
    title: 'La torre y el alfil',
    emoji: '♜',
    exercises: [
      mc('¿Cómo se mueve la torre?', ['En línea recta: arriba, abajo y a los lados', 'En diagonal', 'En forma de L', 'Una casilla'], 'En línea recta: arriba, abajo y a los lados'),
      tab('La torre está en d4. Toca una casilla a la que pueda ir', '8/8/8/8/3R4/8/8/8', 'square', ['d1', 'd2', 'd3', 'd5', 'd6', 'd7', 'd8', 'a4', 'b4', 'c4', 'e4', 'f4', 'g4', 'h4'], 'La torre se mueve por su fila o su columna.'),
      mc('¿Cómo se mueve el alfil?', ['En diagonal', 'En línea recta', 'En forma de L', 'Solo hacia adelante'], 'En diagonal'),
      tab('El alfil está en c1. Toca una casilla a la que pueda ir', '8/8/8/8/8/8/8/2B5', 'square', ['b2', 'a3', 'd2', 'e3', 'f4', 'g5', 'h6'], 'El alfil va en diagonal y siempre se queda en casillas del mismo color.'),
      mc('Un alfil que empieza en casilla clara, ¿puede llegar a una oscura?', ['No, nunca', 'Sí, siempre', 'Solo comiendo', 'Solo al final'], 'No, nunca'),
    ],
  },
  {
    title: 'La dama y el rey',
    emoji: '♛',
    exercises: [
      mc('¿Cómo se mueve la dama?', ['Como torre y alfil juntos', 'Solo en diagonal', 'En forma de L', 'Una casilla'], 'Como torre y alfil juntos', { why: 'La dama es la pieza más poderosa: va en recta y en diagonal.' }),
      tab('La dama está en d4. Toca una casilla en diagonal a la que pueda ir', '8/8/8/8/3Q4/8/8/8', 'square', ['a1', 'b2', 'c3', 'e5', 'f6', 'g7', 'h8', 'a7', 'b6', 'c5', 'e3', 'f2', 'g1'], 'Además de en recta, la dama se mueve en diagonal.'),
      mc('¿Cuántas casillas puede avanzar el rey en cada jugada?', ['Una', 'Dos', 'Las que quiera', 'Tres'], 'Una'),
      tab('El rey está en e4. Toca una casilla a la que pueda ir', '8/8/8/8/4K3/8/8/8', 'square', ['d3', 'd4', 'd5', 'e3', 'e5', 'f3', 'f4', 'f5'], 'El rey va a cualquier casilla vecina.'),
      mc('¿Puede un rey ponerse en una casilla atacada?', ['No, está prohibido', 'Sí', 'Solo una vez', 'Solo el rey negro'], 'No, está prohibido'),
    ],
  },
  {
    title: 'El peón y el caballo',
    emoji: '♞',
    exercises: [
      mc('¿Hacia dónde avanza el peón?', ['Solo hacia adelante', 'Hacia atrás', 'A los lados', 'A donde quiera'], 'Solo hacia adelante'),
      mc('En su primera jugada, un peón puede avanzar…', ['1 o 2 casillas', 'Solo 1', '3 casillas', 'Nada'], '1 o 2 casillas'),
      mc('¿Cómo come el peón?', ['En diagonal, una casilla adelante', 'Hacia adelante', 'Hacia atrás', 'Saltando'], 'En diagonal, una casilla adelante', { why: 'Es la única pieza que come distinto de como se mueve.' }),
      mc('¿Cómo se mueve el caballo?', ['En forma de L', 'En diagonal', 'En línea recta', 'Una casilla'], 'En forma de L', { why: 'Dos casillas en una dirección y una a un lado. ¡Y puede saltar piezas!' }),
      tab('El caballo está en d4. Toca una casilla a la que pueda saltar', '8/8/8/8/3N4/8/8/8', 'square', ['b3', 'b5', 'c2', 'c6', 'e2', 'e6', 'f3', 'f5'], 'Dos casillas en una dirección y una hacia el lado: forma de L.'),
    ],
  },
], 'basics')
