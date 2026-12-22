import type { CourseId, LevelId } from '../types'

export interface CallTurn {
  ask: string
  translation?: string
  /** Palabras clave (sin tildes, en minúscula). Vacío = cualquier respuesta vale */
  expect: string[]
  good: string
  goodTranslation?: string
  hint: string
  sample: string
}

export interface CallScript {
  /** Idioma en el que habla la IA y en el que responde el usuario */
  lang: string
  persona: string
  turns: CallTurn[]
  /** La respuesta se acerca (una errata): «casi» */
  retry: string
  retryTranslation?: string
  /** La respuesta no tiene nada que ver */
  wrong: string
  wrongTranslation?: string
  moveOn: string
  goodbye: string
  goodbyeTranslation?: string
}

const deBase = {
  lang: 'de-DE',
  persona: 'Kiko, un zorro alemán simpático que vive en Berlín',
  retry: 'Fast! Versuch es noch einmal.',
  retryTranslation: '¡Casi! Inténtalo otra vez.',
  wrong: 'Hmm, das passt leider nicht. Schau dir den Tipp an!',
  wrongTranslation: 'Mmm, eso no encaja. ¡Mira la pista!',
  moveOn: 'Kein Problem! Man kann zum Beispiel sagen:',
  goodbye: 'Super gemacht! Bis bald, tschüss!',
  goodbyeTranslation: '¡Muy bien hecho! ¡Hasta pronto, adiós!',
}

const codeBase = {
  lang: 'es-ES',
  persona: 'Kiko, un zorro ingeniero de software que hace entrevistas técnicas amables',
  retry: 'Casi. Dale otra vuelta.',
  wrong: 'Eso no es correcto. Mira la pista e inténtalo otra vez.',
  moveOn: 'No pasa nada. Una respuesta posible sería:',
  goodbye: '¡Gran entrevista! Sigue practicando y nos vemos pronto.',
}

const enBase = {
  lang: 'en-US',
  persona: 'Kiko, un zorro londinense simpático y paciente',
  retry: 'Almost! Try again.',
  retryTranslation: '¡Casi! Inténtalo otra vez.',
  wrong: "Hmm, that doesn't quite fit. Check the hint!",
  wrongTranslation: 'Mmm, eso no encaja del todo. ¡Mira la pista!',
  moveOn: 'No problem! You could say, for example:',
  goodbye: 'Great job! See you soon, bye!',
  goodbyeTranslation: '¡Buen trabajo! ¡Hasta pronto, adiós!',
}

const chessBase = {
  lang: 'es-ES',
  persona: 'Kiko, un zorro entrenador de ajedrez, tranquilo y didáctico',
  retry: 'Casi. Piénsalo otra vez.',
  wrong: 'No exactamente. Mira la pista y vuelve a intentarlo.',
  moveOn: 'No pasa nada. Una respuesta posible sería:',
  goodbye: '¡Buena sesión! Juega una partida hoy y aplica lo aprendido.',
}

export const CALL_SCRIPTS: Record<CourseId, Record<LevelId, CallScript>> = {
  de: {
    beginner: {
      ...deBase,
      turns: [
        {
          ask: 'Hallo! Ich bin Kiko. Wie heißt du?',
          translation: '¡Hola! Soy Kiko. ¿Cómo te llamas?',
          expect: ['ich heisse', 'ich bin', 'mein name', 'heisse'],
          good: 'Freut mich! Das ist ein schöner Name.',
          goodTranslation: '¡Encantado! Es un nombre bonito.',
          hint: 'Prueba: «Ich heiße …»',
          sample: 'Ich heiße Ana.',
        },
        {
          ask: 'Woher kommst du?',
          translation: '¿De dónde eres?',
          expect: ['ich komme aus', 'aus', 'ich bin aus'],
          good: 'Toll! Das klingt interessant.',
          goodTranslation: '¡Genial! Suena interesante.',
          hint: 'Prueba: «Ich komme aus …»',
          sample: 'Ich komme aus Mexiko.',
        },
        {
          ask: 'Wie geht es dir heute?',
          translation: '¿Cómo estás hoy?',
          expect: ['gut', 'super', 'toll', 'schlecht', 'mude', 'okay', 'prima', 'es geht'],
          good: 'Schön zu hören!',
          goodTranslation: '¡Me alegra oírlo!',
          hint: 'Prueba: «Mir geht es gut»',
          sample: 'Mir geht es gut, danke.',
        },
        {
          ask: 'Was isst du gern?',
          translation: '¿Qué te gusta comer?',
          expect: ['gern', 'gerne', 'pizza', 'brot', 'apfel', 'ich esse'],
          good: 'Lecker! Ich esse gern Äpfel.',
          goodTranslation: '¡Qué rico! A mí me gusta comer manzanas.',
          hint: 'Prueba: «Ich esse gern …»',
          sample: 'Ich esse gern Pizza.',
        },
      ],
    },
    intermediate: {
      ...deBase,
      turns: [
        {
          ask: 'Hallo! Was machst du am Wochenende?',
          translation: '¡Hola! ¿Qué haces el fin de semana?',
          expect: ['ich', 'gehe', 'spiele', 'mache', 'treffe', 'lese'],
          good: 'Das klingt nach einem tollen Wochenende!',
          goodTranslation: '¡Suena a un fin de semana genial!',
          hint: 'Prueba: «Am Wochenende gehe ich …»',
          sample: 'Am Wochenende treffe ich Freunde.',
        },
        {
          ask: 'Und was hast du gestern gemacht?',
          translation: '¿Y qué hiciste ayer?',
          expect: ['habe', 'bin', 'gestern'],
          good: 'Sehr gut, perfektes Perfekt!',
          goodTranslation: '¡Muy bien, un Perfekt perfecto!',
          hint: 'Usa el Perfekt: «Gestern habe ich … gemacht»',
          sample: 'Gestern habe ich Fußball gespielt.',
        },
        {
          ask: 'Wie kommst du zur Arbeit oder zur Uni?',
          translation: '¿Cómo vas al trabajo o a la universidad?',
          expect: ['mit dem', 'mit der', 'bus', 'bahn', 'auto', 'fahrrad', 'zu fuss'],
          good: 'Praktisch! Ich fahre meistens mit dem Fahrrad.',
          goodTranslation: '¡Práctico! Yo casi siempre voy en bici.',
          hint: 'Prueba: «Ich fahre mit dem Bus»',
          sample: 'Ich fahre mit der U-Bahn.',
        },
        {
          ask: 'Was kaufst du oft im Supermarkt?',
          translation: '¿Qué compras a menudo en el supermercado?',
          expect: ['kaufe', 'brot', 'milch', 'obst', 'gemuse', 'kase'],
          good: 'Gute Wahl!',
          goodTranslation: '¡Buena elección!',
          hint: 'Prueba: «Ich kaufe oft …»',
          sample: 'Ich kaufe oft Brot und Milch.',
        },
      ],
    },
    advanced: {
      ...deBase,
      turns: [
        {
          ask: 'Guten Tag! Warum lernst du eigentlich Deutsch?',
          translation: '¡Buenos días! ¿Por qué aprendes alemán, en realidad?',
          expect: ['weil', 'damit', 'um', 'denn'],
          good: 'Ein sehr guter Grund!',
          goodTranslation: '¡Una razón muy buena!',
          hint: 'Usa «weil …» con el verbo al final',
          sample: 'Ich lerne Deutsch, weil ich in Deutschland arbeiten möchte.',
        },
        {
          ask: 'Was würdest du machen, wenn du im Lotto gewinnen würdest?',
          translation: '¿Qué harías si ganaras la lotería?',
          expect: ['wurde', 'ware', 'hatte'],
          good: 'Ha! Das würde ich auch gern machen.',
          goodTranslation: '¡Ja! A mí también me gustaría hacerlo.',
          hint: 'Usa Konjunktiv II: «Ich würde …»',
          sample: 'Ich würde um die Welt reisen.',
        },
        {
          ask: 'Was ist deiner Meinung nach der größte Vorteil vom Homeoffice?',
          translation: 'En tu opinión, ¿cuál es la mayor ventaja del teletrabajo?',
          expect: ['meiner meinung nach', 'ich finde', 'ich glaube', 'dass', 'vorteil'],
          good: 'Da stimme ich dir zu.',
          goodTranslation: 'Estoy de acuerdo contigo.',
          hint: 'Prueba: «Meiner Meinung nach …» o «Ich finde, dass …»',
          sample: 'Ich finde, dass man viel Zeit spart.',
        },
        {
          ask: 'Erzähl mir von deiner letzten Reise.',
          translation: 'Cuéntame sobre tu último viaje.',
          expect: ['ich bin', 'ich habe', 'war', 'gefahren', 'geflogen', 'besucht'],
          good: 'Wie spannend! Da möchte ich auch mal hin.',
          goodTranslation: '¡Qué emocionante! A mí también me gustaría ir.',
          hint: 'Usa el Perfekt: «Ich bin nach … geflogen»',
          sample: 'Letzten Sommer bin ich nach Wien gefahren.',
        },
      ],
    },
  },
  code: {
    beginner: {
      ...codeBase,
      turns: [
        {
          ask: '¡Hola! Soy Kiko, tu entrevistador. Para empezar: ¿qué es una variable?',
          expect: ['guarda', 'valor', 'dato', 'almacen', 'nombre', 'caja'],
          good: '¡Exacto! Una variable es un nombre que guarda un valor.',
          hint: 'Pista: piensa en una caja con etiqueta.',
          sample: 'Es un nombre que guarda un valor en memoria.',
        },
        {
          ask: '¿Para qué sirve una sentencia if?',
          expect: ['condicion', 'decidir', 'verdad', 'si ', 'cumple', 'ejecuta'],
          good: 'Muy bien. El if ejecuta código solo si se cumple una condición.',
          hint: 'Pista: tiene que ver con condiciones.',
          sample: 'Sirve para ejecutar código solo si se cumple una condición.',
        },
        {
          ask: '¿Qué diferencia hay entre un bucle for y un while?',
          expect: ['veces', 'condicion', 'repite', 'mientras', 'contador', 'numero'],
          good: 'Correcto. El for suele usarse con un número de repeticiones conocido, y el while mientras se cumpla una condición.',
          hint: 'Pista: ¿sabes cuántas veces se va a repetir?',
          sample: 'El for repite un número de veces conocido y el while mientras se cumpla una condición.',
        },
        {
          ask: 'Última pregunta: ¿qué lenguaje te gustaría dominar y por qué?',
          expect: [],
          good: '¡Gran elección! Lo importante es practicar un poco cada día.',
          hint: 'Cualquier respuesta vale.',
          sample: 'Me gustaría dominar Python porque sirve para muchas cosas.',
        },
      ],
    },
    intermediate: {
      ...codeBase,
      turns: [
        {
          ask: 'Hola de nuevo. ¿Qué es una función y por qué es útil?',
          expect: ['reutiliz', 'bloque', 'repetir', 'codigo', 'parametro', 'devuelve'],
          good: 'Perfecto: las funciones agrupan código reutilizable.',
          hint: 'Pista: evita repetir código.',
          sample: 'Es un bloque de código reutilizable que recibe parámetros y devuelve un valor.',
        },
        {
          ask: '¿Cuál es la diferencia entre un array y un objeto?',
          expect: ['indice', 'clave', 'propiedad', 'lista', 'orden', 'posicion'],
          good: 'Así es: el array usa índices numéricos y el objeto usa claves.',
          hint: 'Pista: ¿cómo accedes a cada elemento?',
          sample: 'El array es una lista ordenada por índices y el objeto guarda pares clave valor.',
        },
        {
          ask: 'Cuando tu código falla, ¿cómo lo depuras?',
          expect: ['console', 'log', 'breakpoint', 'depurador', 'error', 'leer', 'debug', 'mensaje'],
          good: 'Buen método. Leer el error y aislar el problema es clave.',
          hint: 'Pista: ¿qué herramientas usas para ver los valores?',
          sample: 'Leo el mensaje de error y uso console.log o breakpoints.',
        },
        {
          ask: 'Explícame qué hace el método map.',
          expect: ['transforma', 'nuevo', 'cada', 'array', 'elemento', 'aplica'],
          good: 'Exacto: map crea un nuevo array transformando cada elemento.',
          hint: 'Pista: devuelve un array nuevo.',
          sample: 'Crea un nuevo array aplicando una función a cada elemento.',
        },
      ],
    },
    advanced: {
      ...codeBase,
      turns: [
        {
          ask: 'Entrevista senior. ¿Qué es una Promise en JavaScript?',
          expect: ['futuro', 'asincron', 'resuelve', 'valor', 'then', 'await', 'rechaz'],
          good: 'Muy bien: representa un valor asíncrono que se resolverá o se rechazará.',
          hint: 'Pista: valores que llegan más tarde.',
          sample: 'Es un objeto que representa un valor asíncrono que se resolverá o rechazará en el futuro.',
        },
        {
          ask: '¿Qué complejidad tiene la búsqueda binaria y por qué?',
          expect: ['log', 'mitad', 'ordenad', 'divide'],
          good: 'Correcto, O de log n, porque divide el problema a la mitad en cada paso.',
          hint: 'Pista: ¿cuánto se reduce el problema en cada paso?',
          sample: 'Es O de log n porque descarta la mitad de los elementos en cada paso.',
        },
        {
          ask: '¿Cuándo usarías recursión en lugar de un bucle?',
          expect: ['arbol', 'caso base', 'divide', 'estructura', 'anidad', 'grafo', 'jerarqu'],
          good: 'Buena respuesta: brilla con estructuras recursivas como árboles.',
          hint: 'Pista: piensa en árboles o carpetas dentro de carpetas.',
          sample: 'Para recorrer estructuras como árboles o problemas de divide y vencerás.',
        },
        {
          ask: 'Para terminar: ¿cómo trabajas con Git en equipo?',
          expect: ['rama', 'branch', 'pull request', 'merge', 'commit', 'revision', 'review'],
          good: '¡Excelente flujo de trabajo! Estás listo para un equipo real.',
          hint: 'Pista: ramas y revisiones.',
          sample: 'Creo una rama por tarea, hago commits pequeños y abro un pull request para revisión.',
        },
      ],
    },
  },
  en: {
    beginner: {
      ...enBase,
      turns: [
        {
          ask: "Hi! I'm Kiko. What's your name?",
          translation: "¡Hola! Soy Kiko. ¿Cómo te llamas?",
          expect: ["my name", "i am", "im", "name is"],
          good: "Nice to meet you! What a lovely name.",
          goodTranslation: '¡Encantado de conocerte! Qué nombre tan bonito.',
          hint: "Prueba: «My name is …»",
          sample: "My name is Ana.",
        },
        {
          ask: "Where are you from?",
          translation: "¿De dónde eres?",
          expect: ["i am from", "im from", "from"],
          good: "Cool! That sounds amazing.",
          goodTranslation: '¡Genial! Suena increíble.',
          hint: "Prueba: «I am from …»",
          sample: "I'm from Colombia.",
        },
        {
          ask: "How are you today?",
          translation: "¿Cómo estás hoy?",
          expect: ["fine", "good", "great", "ok", "okay", "tired", "well", "not bad"],
          good: "Glad to hear that!",
          goodTranslation: '¡Me alegra oírlo!',
          hint: "Prueba: «I am fine, thanks»",
          sample: "I'm fine, thank you.",
        },
        {
          ask: "Do you have any brothers or sisters?",
          translation: "¿Tienes hermanos o hermanas?",
          expect: ["brother", "sister", "no", "yes", "i have", "only child"],
          good: "Thanks for telling me!",
          goodTranslation: '¡Gracias por contármelo!',
          hint: "Prueba: «I have one brother»",
          sample: "I have one sister.",
        },
      ],
    },
    intermediate: {
      ...enBase,
      turns: [
        {
          ask: "Hey! What do you usually do on weekends?",
          translation: "¡Hola! ¿Qué sueles hacer los fines de semana?",
          expect: ["i", "usually", "go", "play", "watch", "meet", "read"],
          good: "That sounds like a fun weekend!",
          goodTranslation: '¡Suena a un fin de semana divertido!',
          hint: "Prueba: «I usually …»",
          sample: "I usually meet my friends.",
        },
        {
          ask: "What did you do yesterday?",
          translation: "¿Qué hiciste ayer?",
          expect: ["i", "went", "watched", "played", "was", "had", "did", "ate"],
          good: "Nice, perfect use of the past tense!",
          goodTranslation: '¡Bien, uso perfecto del pasado!',
          hint: "Usa el pasado: «Yesterday I went …»",
          sample: "Yesterday I watched a movie.",
        },
        {
          ask: "How do you get to work or school?",
          translation: "¿Cómo vas al trabajo o a la escuela?",
          expect: ["by bus", "by car", "by train", "walk", "bike", "metro", "subway", "on foot"],
          good: "Practical! I usually go by bike.",
          goodTranslation: '¡Práctico! Yo suelo ir en bici.',
          hint: "Prueba: «I go by bus»",
          sample: "I go by train.",
        },
        {
          ask: "What's your favourite food?",
          translation: "¿Cuál es tu comida favorita?",
          expect: ["favourite", "favorite", "i like", "love", "pizza", "pasta", "tacos"],
          good: "Yummy! I love it too.",
          goodTranslation: '¡Qué rico! A mí también me encanta.',
          hint: "Prueba: «My favourite food is …»",
          sample: "My favourite food is pasta.",
        },
      ],
    },
    advanced: {
      ...enBase,
      turns: [
        {
          ask: "Good morning! Why are you learning English?",
          translation: "¡Buenos días! ¿Por qué aprendes inglés?",
          expect: ["because", "so that", "to ", "in order"],
          good: "That is a great reason!",
          goodTranslation: '¡Es una razón genial!',
          hint: "Usa «because …»",
          sample: "I am learning English because I want to work abroad.",
        },
        {
          ask: "What would you do if you won the lottery?",
          translation: "¿Qué harías si ganaras la lotería?",
          expect: ["would", "i would", "id"],
          good: "Ha! I'd love to do that too.",
          goodTranslation: '¡Ja! A mí también me encantaría.',
          hint: "Segundo condicional: «I would …»",
          sample: "I would travel around the world.",
        },
        {
          ask: "In your opinion, what is the biggest advantage of remote work?",
          translation: "En tu opinión, ¿cuál es la mayor ventaja del teletrabajo?",
          expect: ["in my opinion", "i think", "i believe", "advantage", "save", "time"],
          good: "I totally agree with you.",
          goodTranslation: 'Estoy totalmente de acuerdo contigo.',
          hint: "Prueba: «In my opinion …» o «I think that …»",
          sample: "I think you save a lot of time.",
        },
        {
          ask: "Tell me about your last trip.",
          translation: "Cuéntame sobre tu último viaje.",
          expect: ["i went", "i visited", "was", "flew", "travelled", "traveled"],
          good: "How exciting! I would love to go there.",
          goodTranslation: '¡Qué emocionante! Me encantaría ir allí.',
          hint: "Usa el pasado: «Last summer I went to …»",
          sample: "Last summer I went to Lisbon.",
        },
      ],
    },
  },
  chess: {
    beginner: {
      ...chessBase,
      turns: [
        {
          ask: "¡Hola! Soy Kiko, tu entrenador. Para empezar: ¿cómo se mueve el caballo?",
          expect: ["en l", "forma de l", "ele", "salta", "dos casillas"],
          good: "¡Exacto! En forma de L, y es la única pieza que salta.",
          hint: "Pista: piensa en una letra.",
          sample: "Se mueve en forma de L: dos casillas y una de lado.",
        },
        {
          ask: "¿Qué es el jaque mate?",
          expect: ["rey", "escapar", "atacado", "no puede", "termina", "gana"],
          good: "Muy bien. Es el jaque del que el rey no puede escapar.",
          hint: "Pista: tiene que ver con el rey sin salida.",
          sample: "Es cuando el rey está atacado y no puede escapar.",
        },
        {
          ask: "¿Qué pasa cuando un peón llega a la última fila?",
          expect: ["corona", "promociona", "dama", "cambia", "convierte"],
          good: "Correcto, se corona: normalmente en dama.",
          hint: "Pista: se convierte en otra pieza.",
          sample: "Se corona y se convierte en otra pieza, normalmente una dama.",
        },
        {
          ask: "Última pregunta: ¿cuál es tu pieza favorita y por qué?",
          expect: [],
          good: "¡Buena elección! Cada pieza tiene su magia.",
          hint: "Cualquier respuesta vale.",
          sample: "Mi pieza favorita es el caballo porque salta.",
        },
      ],
    },
    intermediate: {
      ...chessBase,
      turns: [
        {
          ask: "Hola de nuevo. ¿Qué es una clavada?",
          expect: ["no puede mover", "detras", "expone", "valiosa", "rey", "linea"],
          good: "Perfecto: la pieza clavada no puede moverse sin exponer otra más valiosa.",
          hint: "Pista: ¿qué hay detrás de la pieza atacada?",
          sample: "Es cuando una pieza no puede moverse porque detrás hay otra más valiosa.",
        },
        {
          ask: "¿Qué es una horquilla?",
          expect: ["dos", "doble", "a la vez", "caballo", "ataca"],
          good: "Así es: un ataque doble, muy típico del caballo.",
          hint: "Pista: ¿cuántas piezas se atacan?",
          sample: "Es atacar dos piezas a la vez, por ejemplo con el caballo.",
        },
        {
          ask: "Dime tres principios de la apertura.",
          expect: ["centro", "desarroll", "enroc", "rey", "piezas", "dama"],
          good: "Buen resumen: centro, desarrollo y seguridad del rey.",
          hint: "Pista: el centro, las piezas y el rey.",
          sample: "Controlar el centro, desarrollar las piezas y enrocar pronto.",
        },
        {
          ask: "¿Qué apertura juegas o te gustaría aprender?",
          expect: [],
          good: "¡Gran idea! Estúdiala con partidas de maestros.",
          hint: "Cualquier respuesta vale.",
          sample: "Me gustaría aprender la defensa siciliana.",
        },
      ],
    },
    advanced: {
      ...chessBase,
      turns: [
        {
          ask: "Sesión avanzada. ¿Por qué un peón pasado es tan valioso?",
          expect: ["corona", "nadie", "frenar", "avanzar", "rival", "promocion"],
          good: "Exacto: ningún peón rival puede frenarlo y amenaza con coronar.",
          hint: "Pista: piensa en la última fila.",
          sample: "Porque ningún peón rival puede frenarlo y amenaza con coronarse.",
        },
        {
          ask: "¿Qué papel tiene el rey en el final?",
          expect: ["activ", "centro", "ataca", "pieza", "fuerte"],
          good: "Muy bien: en el final el rey se vuelve una pieza de ataque.",
          hint: "Pista: ya no tiene que esconderse.",
          sample: "En el final el rey debe activarse e ir al centro.",
        },
        {
          ask: "Explícame qué es el zugzwang.",
          expect: ["cualquier", "empeora", "obligado", "mover", "pierde", "perjudica"],
          good: "Correcto: cualquier jugada empeora tu posición.",
          hint: "Pista: estás obligado a mover.",
          sample: "Es cuando cualquier jugada empeora tu posición, pero estás obligado a mover.",
        },
        {
          ask: "Para terminar: ¿cómo analizas tus partidas?",
          expect: ["error", "motor", "revis", "jugada", "aprend", "analiz", "apert"],
          good: "¡Excelente hábito! Así se mejora de verdad.",
          hint: "Pista: ¿qué buscas al repasarlas?",
          sample: "Reviso los errores, busco las jugadas candidatas y luego lo compruebo con un motor.",
        },
      ],
    },
  },
}
