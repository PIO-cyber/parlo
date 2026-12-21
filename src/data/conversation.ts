import type { CourseId, LevelId } from '../types'

export interface CallTurn {
  ask: string
  translation?: string
  /** Palabras clave (sin tildes, en minúscula). Vacío = cualquier respuesta vale */
  expect: string[]
  good: string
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
          hint: 'Prueba: «Ich heiße …»',
          sample: 'Ich heiße Ana.',
        },
        {
          ask: 'Woher kommst du?',
          translation: '¿De dónde eres?',
          expect: ['ich komme aus', 'aus', 'ich bin aus'],
          good: 'Toll! Das klingt interessant.',
          hint: 'Prueba: «Ich komme aus …»',
          sample: 'Ich komme aus Mexiko.',
        },
        {
          ask: 'Wie geht es dir heute?',
          translation: '¿Cómo estás hoy?',
          expect: ['gut', 'super', 'toll', 'schlecht', 'mude', 'okay', 'prima', 'es geht'],
          good: 'Schön zu hören!',
          hint: 'Prueba: «Mir geht es gut»',
          sample: 'Mir geht es gut, danke.',
        },
        {
          ask: 'Was isst du gern?',
          translation: '¿Qué te gusta comer?',
          expect: ['gern', 'gerne', 'pizza', 'brot', 'apfel', 'ich esse'],
          good: 'Lecker! Ich esse gern Äpfel.',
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
          hint: 'Prueba: «Am Wochenende gehe ich …»',
          sample: 'Am Wochenende treffe ich Freunde.',
        },
        {
          ask: 'Und was hast du gestern gemacht?',
          translation: '¿Y qué hiciste ayer?',
          expect: ['habe', 'bin', 'gestern'],
          good: 'Sehr gut, perfektes Perfekt!',
          hint: 'Usa el Perfekt: «Gestern habe ich … gemacht»',
          sample: 'Gestern habe ich Fußball gespielt.',
        },
        {
          ask: 'Wie kommst du zur Arbeit oder zur Uni?',
          translation: '¿Cómo vas al trabajo o a la universidad?',
          expect: ['mit dem', 'mit der', 'bus', 'bahn', 'auto', 'fahrrad', 'zu fuss'],
          good: 'Praktisch! Ich fahre meistens mit dem Fahrrad.',
          hint: 'Prueba: «Ich fahre mit dem Bus»',
          sample: 'Ich fahre mit der U-Bahn.',
        },
        {
          ask: 'Was kaufst du oft im Supermarkt?',
          translation: '¿Qué compras a menudo en el supermercado?',
          expect: ['kaufe', 'brot', 'milch', 'obst', 'gemuse', 'kase'],
          good: 'Gute Wahl!',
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
          hint: 'Usa «weil …» con el verbo al final',
          sample: 'Ich lerne Deutsch, weil ich in Deutschland arbeiten möchte.',
        },
        {
          ask: 'Was würdest du machen, wenn du im Lotto gewinnen würdest?',
          translation: '¿Qué harías si ganaras la lotería?',
          expect: ['wurde', 'ware', 'hatte'],
          good: 'Ha! Das würde ich auch gern machen.',
          hint: 'Usa Konjunktiv II: «Ich würde …»',
          sample: 'Ich würde um die Welt reisen.',
        },
        {
          ask: 'Was ist deiner Meinung nach der größte Vorteil vom Homeoffice?',
          translation: 'En tu opinión, ¿cuál es la mayor ventaja del teletrabajo?',
          expect: ['meiner meinung nach', 'ich finde', 'ich glaube', 'dass', 'vorteil'],
          good: 'Da stimme ich dir zu.',
          hint: 'Prueba: «Meiner Meinung nach …» o «Ich finde, dass …»',
          sample: 'Ich finde, dass man viel Zeit spart.',
        },
        {
          ask: 'Erzähl mir von deiner letzten Reise.',
          translation: 'Cuéntame sobre tu último viaje.',
          expect: ['ich bin', 'ich habe', 'war', 'gefahren', 'geflogen', 'besucht'],
          good: 'Wie spannend! Da möchte ich auch mal hin.',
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
}
