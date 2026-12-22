import type { Course } from '../../types'
import { chessBasics } from './basics'
import { EMPTY_FEN, mc, ord, START_FEN, tab, unit, voz } from '../builders'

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
  units: [
    chessBasics,
    unit('chess', 'beginner', 'Primeros movimientos', 'El tablero, las piezas y cómo se mueven', [
      {
        title: 'El tablero',
        emoji: '🏁',
        exercises: [
          mc('¿Cuántas casillas tiene un tablero de ajedrez?', ['64', '32', '81', '100'], '64', {
            why: 'El tablero tiene 8 columnas × 8 filas = 64 casillas.',
          }),
          tab('Toca la casilla h1', EMPTY_FEN, 'square', ['h1'], 'Las columnas van de la a a la h (izquierda a derecha) y las filas del 1 al 8 (de abajo arriba). h1 es la esquina inferior derecha, siempre blanca.'),
          ord('Ordena las columnas de izquierda a derecha (lado blanco)', 'Columnas', ['a', 'b', 'c', 'd'], ['z', 'x'], { code: true }),
          voz('↕️', 'Las líneas verticales del tablero se llaman…', ['columnas', 'columna', 'las columnas'], 'columnas'),
          tab('Toca la casilla e4', EMPTY_FEN, 'square', ['e4'], 'Columna e (la quinta desde la izquierda) y fila 4.'),
          mc('¿Quién mueve primero?', ['Las blancas', 'Las negras', 'Se sortea cada jugada', 'El más joven'], 'Las blancas'),
        ],
      },
      {
        title: 'Las piezas',
        emoji: '♞',
        exercises: [
          mc('¿Qué pieza se mueve en forma de «L»?', ['El caballo', 'El alfil', 'La torre', 'El rey'], 'El caballo'),
          mc('¿Qué pieza se mueve solo en diagonal?', ['El alfil', 'La torre', 'El caballo', 'El peón'], 'El alfil'),
          ord('Ordena de menor a mayor valor', 'Valor de las piezas', ['peón', 'caballo', 'torre', 'dama'], ['rey'], {
            why: 'Valores aproximados: peón 1, caballo/alfil 3, torre 5, dama 9. El rey no tiene precio.',
          }),
          voz('👑', 'La pieza más poderosa del tablero', ['dama', 'la dama', 'reina', 'la reina'], 'la dama'),
          tab('Mueve el caballo a cualquier casilla legal', '8/8/8/8/8/8/8/6N1', 'move', ['g1f3', 'g1h3', 'g1e2'], 'Desde g1 el caballo salta en «L» a f3, h3 o e2.'),
          mc('¿Cuántos peones tiene cada jugador al empezar?', ['8', '6', '10', '16'], '8'),
        ],
      },
      {
        title: 'Movimientos especiales',
        emoji: '✨',
        exercises: [
          mc('¿Qué dos piezas participan en el enroque?', ['Rey y torre', 'Rey y dama', 'Torre y alfil', 'Rey y caballo'], 'Rey y torre'),
          mc('Un peón que llega a la última fila…', ['Se corona (promociona)', 'Desaparece', 'Vuelve a su casilla', 'Se queda bloqueado'], 'Se corona (promociona)', {
            why: 'Se cambia por dama, torre, alfil o caballo. Casi siempre se elige dama.',
          }),
          mc('¿Cuántas casillas puede avanzar un peón en su primer movimiento?', ['1 o 2', 'Solo 1', 'Hasta 3', 'Las que quiera'], '1 o 2'),
          voz('🥷', 'Captura especial de peón al paso', ['al paso', 'captura al paso', 'en passant'], 'al paso'),
          tab('Enroca corto: mueve el rey dos casillas hacia la torre', 'r3k2r/8/8/8/8/8/8/R3K2R', 'move', ['e1g1'], 'En el enroque corto el rey va de e1 a g1 y la torre de h1 salta a f1.'),
          mc('¿Se puede enrocar estando en jaque?', ['No', 'Sí', 'Solo el enroque corto', 'Solo si es la primera jugada'], 'No'),
        ],
      },
      {
        title: 'Jaque y mate',
        emoji: '⚔️',
        exercises: [
          mc('«Jaque» significa que…', ['El rey está atacado', 'La partida terminó', 'Se perdió la dama', 'Es tablas'], 'El rey está atacado'),
          mc('Si el rey está en jaque y no tiene forma de escapar, es…', ['Jaque mate', 'Ahogado', 'Tablas', 'Enroque'], 'Jaque mate'),
          mc('El rey NO está en jaque pero no tiene jugadas legales: es…', ['Ahogado (tablas)', 'Jaque mate', 'Victoria', 'Jaque perpetuo'], 'Ahogado (tablas)', {
            why: 'El ahogado termina la partida en tablas, aunque un bando tenga mucho más material.',
          }),
          ord('Las tres formas de salir de un jaque', 'Respuestas al jaque', ['mover', 'tapar', 'capturar'], ['enrocar', 'pasar'], {
            why: 'Mover el rey, interponer una pieza (tapar) o capturar la pieza que da jaque.',
          }),
          tab('Encuentra el mate en 1 (juegan blancas)', '6k1/5ppp/8/8/8/8/8/R5K1', 'move', ['a1a8'], 'Ta8# es el «mate del pasillo»: los propios peones encierran al rey negro.'),
          voz('🏆', 'Lo que se dice al ganar atrapando al rey', ['jaque mate', 'mate', 'jaquemate'], 'jaque mate'),
        ],
      },
    ]),
    unit('chess', 'intermediate', 'Tácticas', 'Notación, clavadas, horquillas y aperturas', [
      {
        title: 'Notación',
        emoji: '📝',
        exercises: [
          mc('En notación algebraica, ¿qué letra es el caballo?', ['C', 'K', 'A', 'N'], 'C', {
            why: 'En español: R rey, D dama, T torre, A alfil, C caballo. En inglés el caballo es N.',
          }),
          mc('¿Qué significa «O-O»?', ['Enroque corto', 'Enroque largo', 'Tablas', 'Jaque'], 'Enroque corto'),
          mc('¿Qué significa «Axf7+»?', ['El alfil captura en f7 y da jaque', 'El alfil va a f7 y es mate', 'La dama captura en f7', 'El alfil se corona en f7'], 'El alfil captura en f7 y da jaque', {
            display: 'Axf7+',
            code: true,
          }),
          ord('Escribe: la dama va a h5', 'Notación', ['D', 'h5'], ['R', 'x', 'h4'], { code: true }),
          tab('Las blancas juegan Cf3. Toca la casilla de destino', START_FEN, 'square', ['f3'], '«Cf3» = el caballo (C) va a la casilla f3.'),
          voz('❗', 'Signo que marca una muy buena jugada', ['exclamación', 'signo de exclamación', 'admiración'], 'exclamación (!)'),
        ],
      },
      {
        title: 'La clavada',
        emoji: '📌',
        exercises: [
          mc('Una clavada es cuando una pieza…', ['No puede moverse sin dejar expuesta otra más valiosa', 'Ataca dos piezas a la vez', 'Se corona', 'Queda sin defender'], 'No puede moverse sin dejar expuesta otra más valiosa'),
          mc('¿Qué piezas pueden clavar?', ['Alfil, torre y dama', 'Solo el caballo', 'Solo los peones', 'El rey'], 'Alfil, torre y dama', {
            why: 'Clavar exige atacar en línea recta o diagonal, y el caballo salta.',
          }),
          mc('Si la pieza clavada protege al rey, la clavada es…', ['Absoluta', 'Relativa', 'Ilegal', 'Doble'], 'Absoluta', {
            why: 'Es ilegal mover una pieza que dejaría al propio rey en jaque.',
          }),
          ord('Ordena la línea de una clavada', 'Alfil → caballo → rey', ['alfil', 'caballo', 'rey'], ['peón'], {}),
          tab('Toca la pieza negra que está clavada', '4k3/3n4/8/1B6/8/8/8/4K3', 'square', ['d7'], 'El caballo de d7 no puede moverse: dejaría a su rey en jaque del alfil de b5.'),
          voz('📌', 'Táctica en la que una pieza no puede moverse', ['clavada', 'la clavada', 'clavar'], 'clavada'),
        ],
      },
      {
        title: 'La horquilla',
        emoji: '🍴',
        exercises: [
          mc('Una horquilla (o doble ataque) es…', ['Atacar dos piezas a la vez', 'Mover dos piezas a la vez', 'Un enroque doble', 'Coronar dos peones'], 'Atacar dos piezas a la vez'),
          mc('¿Qué pieza es famosa por sus horquillas?', ['El caballo', 'El rey', 'La torre', 'El peón'], 'El caballo'),
          mc('Una horquilla que ataca al rey y a la dama se llama a veces…', ['Horquilla real', 'Enroque', 'Gambito', 'Zugzwang'], 'Horquilla real'),
          ord('Ordena: el caballo ataca rey y torre', 'Táctica', ['caballo', 'ataca', 'rey', 'y', 'torre'], ['dama', 'alfil']),
          tab('Haz una horquilla con el caballo', '2q3k1/8/8/3N4/8/8/8/4K3', 'move', ['d5e7'], 'Ce7+ da jaque al rey y ataca a la dama a la vez.'),
          voz('🍴', 'Ataque doble del caballo', ['horquilla', 'la horquilla', 'tenedor'], 'horquilla'),
        ],
      },
      {
        title: 'Aperturas',
        emoji: '🚪',
        exercises: [
          mc('¿Cuál NO es un principio de la apertura?', ['Mover la dama muchas veces al inicio', 'Controlar el centro', 'Desarrollar piezas', 'Enrocar pronto'], 'Mover la dama muchas veces al inicio'),
          mc('¿Qué apertura empieza con 1.e4 e5 2.Cf3 Cc6 3.Ab5?', ['Española (Ruy López)', 'Siciliana', 'Francesa', 'Gambito de dama'], 'Española (Ruy López)', {
            display: '1.e4 e5 2.Cf3 Cc6 3.Ab5',
            code: true,
          }),
          mc('Las negras responden 1.e4 con 1…c5. Es la…', ['Defensa Siciliana', 'Defensa Francesa', 'Defensa Caro-Kann', 'Apertura Italiana'], 'Defensa Siciliana'),
          ord('Ordena el inicio del Gambito de Dama', 'Blancas', ['1.d4', 'd5', '2.c4'], ['e4', 'Cf3'], { code: true }),
          tab('Juega 1.e4: avanza dos casillas el peón del rey', START_FEN, 'move', ['e2e4'], 'El peón de e2 puede avanzar dos casillas en su primer movimiento: e4.'),
          voz('🎁', 'Apertura en la que se sacrifica un peón para ganar ventaja', ['gambito', 'un gambito', 'el gambito'], 'gambito'),
        ],
      },
    ]),
    unit('chess', 'advanced', 'Estrategia y finales', 'Estructuras, planes, finales y psicología', [
      {
        title: 'Estructura de peones',
        emoji: '🧱',
        exercises: [
          mc('Un peón sin peones propios en las columnas vecinas es un peón…', ['Aislado', 'Doblado', 'Pasado', 'Retrasado'], 'Aislado'),
          mc('Un peón pasado es aquel que…', ['No tiene peones rivales delante ni en columnas vecinas', 'Ya se coronó', 'Está doblado', 'Captura al paso'], 'No tiene peones rivales delante ni en columnas vecinas'),
          mc('Dos peones del mismo color en la misma columna son…', ['Peones doblados', 'Peones aislados', 'Peones colgantes', 'Cadena de peones'], 'Peones doblados'),
          ord('Ordena: los peones pasados deben…', 'Consejo', ['ser', 'empujados'], ['quietos', 'cambiados']),
          tab('Toca el peón pasado', '6k1/8/1p6/4P3/P7/8/8/6K1', 'square', ['e5'], 'Ningún peón negro está delante del de e5 ni en las columnas d o f: es pasado. El de a4 lo frena el peón de b6.'),
          voz('⛓️', 'Peones en diagonal que se protegen entre sí', ['cadena de peones', 'cadena', 'una cadena'], 'cadena de peones'),
        ],
      },
      {
        title: 'Finales',
        emoji: '🏁',
        exercises: [
          mc('En los finales, el rey debe…', ['Activarse e ir al centro', 'Esconderse en la esquina', 'No moverse', 'Enrocar'], 'Activarse e ir al centro'),
          mc('La «oposición» trata sobre…', ['La posición de los dos reyes', 'Dos torres enfrentadas', 'El valor del alfil', 'El tiempo en el reloj'], 'La posición de los dos reyes'),
          mc('Rey y torre contra rey solo…', ['Siempre ganan', 'Son tablas', 'Dependen del turno', 'Pierden'], 'Siempre ganan'),
          ord('Ordena: técnica de la posición de Lucena', 'Final de torres', ['construir', 'un', 'puente'], ['enrocar', 'coronar']),
          tab('Mate en 1 con la dama (juegan blancas)', '7k/Q7/6K1/8/8/8/8/8', 'move', ['a7g7', 'a7a8', 'a7b8', 'a7h7'], 'Con el rey blanco en g6 cubriendo g7 y h7, Dg7#, Da8#, Db8# o Dh7# dan mate.'),
          voz('🧊', 'Situación en la que cualquier jugada empeora tu posición (palabra alemana)', ['zugzwang', 'zug zwang', 'sugswang'], 'zugzwang'),
        ],
      },
      {
        title: 'Sacrificios',
        emoji: '💥',
        exercises: [
          mc('Un sacrificio es…', ['Entregar material a cambio de ventaja', 'Perder una pieza por error', 'Cambiar piezas iguales', 'Rendirse'], 'Entregar material a cambio de ventaja'),
          mc('El sacrificio en h7 que expone al rey enrocado se llama…', ['Sacrificio griego', 'Gambito de rey', 'Mate del pastor', 'Mate del pasillo'], 'Sacrificio griego'),
          mc('El mate con una torre en la última fila contra un rey encerrado por sus peones es…', ['Mate del pasillo', 'Mate del loco', 'Mate de Legal', 'Mate ahogado'], 'Mate del pasillo'),
          ord('Ordena el mate del pastor (blancas)', 'Jugadas blancas', ['e4', 'Ac4', 'Dh5', 'Dxf7#'], ['Cf3', 'd4'], { code: true }),
          tab('Termina el mate del pastor', 'r1bqkb1r/pppp1ppp/2n2n2/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR', 'move', ['h5f7'], 'Dxf7#: la dama, protegida por el alfil de c4, captura en f7 y es mate.'),
          voz('🎯', 'Una combinación de jugadas forzadas', ['combinación', 'combinacion', 'una combinación'], 'combinación'),
        ],
      },
      {
        title: 'Mentalidad',
        emoji: '🧠',
        exercises: [
          mc('Antes de mover, conviene preguntarse…', ['¿Qué amenaza mi rival?', '¿Cuál es la pieza más bonita?', '¿Cuánto falta para cenar?', 'Nada, mover rápido'], '¿Qué amenaza mi rival?'),
          mc('Las «jugadas candidatas» son…', ['Las opciones que vale la pena calcular', 'Las jugadas de apertura', 'Los movimientos ilegales', 'Las jugadas del rival'], 'Las opciones que vale la pena calcular'),
          mc('Tras perder una partida, lo más útil es…', ['Analizarla para aprender', 'Borrarla y olvidarla', 'Jugar enseguida otra muy rápida', 'Culpar al reloj'], 'Analizarla para aprender'),
          ord('Ordena el proceso de pensamiento', 'Cada jugada', ['amenazas', 'candidatas', 'calcular', 'mover'], ['adivinar']),
          tab('¿Qué amenaza el rival? Toca tu pieza atacada', '4k3/8/8/8/8/2n5/8/3QK3', 'square', ['d1'], 'El caballo negro de c3 ataca a tu dama en d1. ¡Mírala antes de mover!'),
          voz('⏱️', 'Problema de quedarse sin tiempo en el reloj', ['apuros de tiempo', 'zeitnot', 'apuro de tiempo'], 'apuros de tiempo'),
        ],
      },
    ]),
  ],
}
