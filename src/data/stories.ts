// ── Historias cortas con Kiko (alemán e inglés) ──
// Se leen o escuchan línea a línea; entre medias hay preguntas para ver si se entendió.

export type StoryStep =
  | { type: 'line'; who: string; emoji: string; text: string; es: string }
  | { type: 'q'; prompt: string; options: string[]; answer: string }

export interface Story {
  id: string
  title: string
  emoji: string
  steps: StoryStep[]
}

const K = (text: string, es: string): StoryStep => ({ type: 'line', who: 'Kiko', emoji: '🦊', text, es })
const P = (who: string, emoji: string) => (text: string, es: string): StoryStep => ({ type: 'line', who, emoji, text, es })
const Q = (prompt: string, answer: string, wrong: string[]): StoryStep => ({ type: 'q', prompt, options: [answer, ...wrong], answer })

const lena = P('Lena', '👩')
const bäcker = P('Bäcker', '👨‍🍳')
const tom = P('Tom', '👦')
const kellnerin = P('Kellnerin', '👩‍🍳')
const emma = P('Emma', '👧')
const seller = P('Seller', '🧑‍🌾')
const sam = P('Sam', '🧑')
const doctor = P('Doctor', '🧑‍⚕️')

export const STORIES: Record<'de' | 'en', Story[]> = {
  de: [
    {
      id: 'de-s1',
      title: 'Hallo, Lena!',
      emoji: '👋',
      steps: [
        K('Hallo! Ich bin Kiko.', '¡Hola! Soy Kiko.'),
        lena('Hallo, Kiko! Ich heiße Lena.', '¡Hola, Kiko! Me llamo Lena.'),
        K('Wie geht es dir, Lena?', '¿Cómo estás, Lena?'),
        lena('Gut, danke! Und dir?', '¡Bien, gracias! ¿Y tú?'),
        Q('¿Cómo se llama la chica?', 'Lena', ['Kiko', 'Anna', 'Tom']),
        K('Sehr gut! Ich komme aus dem Wald.', '¡Muy bien! Vengo del bosque.'),
        lena('Ich komme aus Berlin.', 'Yo vengo de Berlín.'),
        Q('¿De dónde viene Lena?', 'De Berlín', ['Del bosque', 'De Madrid', 'De Viena']),
        K('Tschüss, Lena!', '¡Adiós, Lena!'),
        lena('Bis bald, Kiko!', '¡Hasta pronto, Kiko!'),
        Q('¿Qué significa «Bis bald»?', 'Hasta pronto', ['Buenos días', 'Gracias', 'Por favor']),
      ],
    },
    {
      id: 'de-s2',
      title: 'In der Bäckerei',
      emoji: '🥨',
      steps: [
        bäcker('Guten Morgen! Was möchtest du?', '¡Buenos días! ¿Qué quieres?'),
        K('Guten Morgen! Ich möchte ein Brot, bitte.', '¡Buenos días! Quiero un pan, por favor.'),
        bäcker('Gern. Noch etwas?', 'Con gusto. ¿Algo más?'),
        K('Ja, zwei Brezeln.', 'Sí, dos pretzels.'),
        Q('¿Qué pide Kiko primero?', 'Un pan', ['Un café', 'Dos pasteles', 'Agua']),
        bäcker('Das kostet vier Euro.', 'Eso cuesta cuatro euros.'),
        K('Hier, bitte. Danke schön!', 'Aquí tiene. ¡Muchas gracias!'),
        Q('¿Cuánto cuesta todo?', 'Cuatro euros', ['Dos euros', 'Diez euros', 'Un euro']),
        bäcker('Bitte! Einen schönen Tag!', '¡De nada! ¡Que tengas un buen día!'),
        Q('¿Cuántas Brezeln compra Kiko?', 'Dos', ['Una', 'Tres', 'Ninguna']),
      ],
    },
    {
      id: 'de-s3',
      title: 'Im Café',
      emoji: '☕',
      steps: [
        kellnerin('Hallo! Was trinkst du?', '¡Hola! ¿Qué bebes?'),
        tom('Einen Kaffee mit Milch, bitte.', 'Un café con leche, por favor.'),
        K('Und ich nehme einen Tee.', 'Y yo tomo un té.'),
        Q('¿Qué bebe Tom?', 'Café con leche', ['Té', 'Agua', 'Zumo']),
        kellnerin('Möchtet ihr auch Kuchen?', '¿Queréis también pastel?'),
        tom('Nein, danke. Ich habe keinen Hunger.', 'No, gracias. No tengo hambre.'),
        K('Ich schon! Einen Apfelkuchen, bitte.', '¡Yo sí! Un pastel de manzana, por favor.'),
        Q('¿Quién tiene hambre?', 'Kiko', ['Tom', 'La camarera', 'Nadie']),
        kellnerin('Kommt sofort!', '¡Ahora mismo!'),
        Q('¿Qué pastel pide Kiko?', 'De manzana', ['De chocolate', 'De fresa', 'De queso']),
      ],
    },
    {
      id: 'de-s4',
      title: 'Ein Tag im Park',
      emoji: '🌳',
      steps: [
        K('Heute ist Samstag. Die Sonne scheint!', 'Hoy es sábado. ¡Brilla el sol!'),
        lena('Gehen wir in den Park?', '¿Vamos al parque?'),
        K('Ja, gute Idee! Ich nehme meinen Ball.', '¡Sí, buena idea! Llevo mi pelota.'),
        Q('¿Qué día es hoy?', 'Sábado', ['Lunes', 'Domingo', 'Viernes']),
        lena('Im Park spielen viele Kinder.', 'En el parque juegan muchos niños.'),
        K('Schau mal, ein Hund! Er ist sehr groß.', '¡Mira, un perro! Es muy grande.'),
        Q('¿Cómo es el perro?', 'Muy grande', ['Muy pequeño', 'Negro', 'Viejo']),
        lena('Es ist spät. Ich gehe nach Hause.', 'Es tarde. Me voy a casa.'),
        K('Bis morgen, Lena!', '¡Hasta mañana, Lena!'),
        Q('¿Qué lleva Kiko al parque?', 'Su pelota', ['Su perro', 'Un libro', 'Comida']),
      ],
    },
  ],
  en: [
    {
      id: 'en-s1',
      title: 'Hello, Emma!',
      emoji: '👋',
      steps: [
        K('Hi! My name is Kiko.', '¡Hola! Me llamo Kiko.'),
        emma('Hello, Kiko! I am Emma.', '¡Hola, Kiko! Soy Emma.'),
        K('Nice to meet you, Emma!', '¡Encantado de conocerte, Emma!'),
        emma('Nice to meet you too. Where are you from?', 'Igualmente. ¿De dónde eres?'),
        Q('¿Cómo se llama la chica?', 'Emma', ['Kiko', 'Anna', 'Sam']),
        K('I am from the forest. And you?', 'Soy del bosque. ¿Y tú?'),
        emma('I am from London.', 'Soy de Londres.'),
        Q('¿De dónde es Emma?', 'De Londres', ['Del bosque', 'De Nueva York', 'De Madrid']),
        K('See you later, Emma!', '¡Hasta luego, Emma!'),
        emma('Bye, Kiko!', '¡Adiós, Kiko!'),
        Q('¿Qué significa «See you later»?', 'Hasta luego', ['Buenas noches', 'Gracias', 'Perdón']),
      ],
    },
    {
      id: 'en-s2',
      title: 'At the market',
      emoji: '🍎',
      steps: [
        seller('Good morning! Can I help you?', '¡Buenos días! ¿Te puedo ayudar?'),
        K('Yes, please. I want three apples.', 'Sí, por favor. Quiero tres manzanas.'),
        seller('Red or green?', '¿Rojas o verdes?'),
        K('Red, please. They are sweet.', 'Rojas, por favor. Son dulces.'),
        Q('¿Cuántas manzanas quiere Kiko?', 'Tres', ['Dos', 'Cinco', 'Una']),
        seller('Anything else?', '¿Algo más?'),
        K('Some bananas, too. How much is it?', 'Unos plátanos también. ¿Cuánto es?'),
        seller('Five dollars, please.', 'Cinco dólares, por favor.'),
        Q('¿De qué color son las manzanas?', 'Rojas', ['Verdes', 'Amarillas', 'Moradas']),
        K('Here you are. Thank you!', 'Aquí tiene. ¡Gracias!'),
        Q('¿Cuánto paga Kiko?', 'Cinco dólares', ['Tres dólares', 'Diez dólares', 'Un dólar']),
      ],
    },
    {
      id: 'en-s3',
      title: 'At the doctor',
      emoji: '🩺',
      steps: [
        doctor('Hello, Sam. What is the problem?', 'Hola, Sam. ¿Cuál es el problema?'),
        sam('I have a headache and I am very tired.', 'Me duele la cabeza y estoy muy cansado.'),
        doctor('Do you sleep well?', '¿Duermes bien?'),
        sam('No, I go to bed very late.', 'No, me acuesto muy tarde.'),
        Q('¿Qué le duele a Sam?', 'La cabeza', ['La pierna', 'El estómago', 'Nada']),
        doctor('You need to sleep eight hours and drink water.', 'Necesitas dormir ocho horas y beber agua.'),
        sam('Okay, thank you, doctor.', 'Vale, gracias, doctor.'),
        Q('¿Cuántas horas debe dormir Sam?', 'Ocho', ['Cinco', 'Diez', 'Seis']),
        K('Get well soon, Sam!', '¡Que te mejores, Sam!'),
        Q('¿Por qué está cansado Sam?', 'Se acuesta muy tarde', ['Trabaja mucho', 'Corre mucho', 'Come poco']),
      ],
    },
    {
      id: 'en-s4',
      title: 'A rainy day',
      emoji: '🌧️',
      steps: [
        K('Oh no, it is raining today.', 'Oh no, hoy está lloviendo.'),
        sam('We can stay at home and play a game.', 'Podemos quedarnos en casa y jugar a algo.'),
        K('Great idea! Do you like chess?', '¡Buena idea! ¿Te gusta el ajedrez?'),
        sam('Yes, I love chess!', '¡Sí, me encanta el ajedrez!'),
        Q('¿Qué tiempo hace?', 'Llueve', ['Hace sol', 'Nieva', 'Hace viento']),
        K('I am hungry. Let us make pizza.', 'Tengo hambre. Hagamos pizza.'),
        sam('With cheese and tomato!', '¡Con queso y tomate!'),
        Q('¿A qué juegan?', 'Al ajedrez', ['Al fútbol', 'A las cartas', 'Al escondite']),
        K('This is the best rainy day!', '¡Este es el mejor día de lluvia!'),
        Q('¿Qué cocinan?', 'Pizza', ['Sopa', 'Pasta', 'Un pastel']),
      ],
    },
  ],
}
