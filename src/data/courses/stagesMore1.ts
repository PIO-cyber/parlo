// ── Más unidades de Alemán e Inglés: Etapa 1 (Fundamentos) ──
// Mismo formato que stagesData.ts: «español | alemán | inglés».
import type { VocabUnit } from './stagesData'

const L = (title: string, emoji: string, words: string, sentences: string) => ({ title, emoji, words, sentences })

export const STAGE1_MORE_BEGINNER: VocabUnit[] = [
  {
    key: 'colors', stage: 1, level: 'beginner', title: 'Colores y formas', subtitle: 'Colores, formas, tamaños y cosas de casa',
    lessons: [
      L('Colores', '🎨', `rojo | rot | red
azul | blau | blue
verde | grün | green
amarillo | gelb | yellow
negro | schwarz | black
blanco | weiß | white`, `El coche es rojo | Das Auto ist rot | The car is red
Me gusta el azul | Ich mag Blau | I like blue`),
      L('Más colores', '🌈', `naranja | orange | orange
morado | lila | purple
rosa | rosa | pink
gris | grau | grey
marrón | braun | brown
el color | die Farbe | colour`, `Mi gato es gris | Meine Katze ist grau | My cat is grey
¿Qué color te gusta? | Welche Farbe magst du? | Which colour do you like?`),
      L('Formas', '🧩', `el círculo | der Kreis | circle
el cuadrado | das Quadrat | square
el triángulo | das Dreieck | triangle
la línea | die Linie | line
redondo | rund | round
el punto | der Punkt | dot`, `La mesa es redonda | Der Tisch ist rund | The table is round
Dibuja un círculo | Zeichne einen Kreis | Draw a circle`),
      L('Tamaños', '📏', `grande | groß | big
pequeño | klein | small
largo | lang | long
corto | kurz | short
alto | hoch | high
bajo | niedrig | low`, `La casa es pequeña | Das Haus ist klein | The house is small
El camino es largo | Der Weg ist lang | The road is long`),
    ],
  },
  {
    key: 'clock', stage: 1, level: 'beginner', title: 'Números y horas', subtitle: 'Contar hasta cien, la hora y el calendario',
    lessons: [
      L('Del 11 al 20', '🔢', `once | elf | eleven
doce | zwölf | twelve
trece | dreizehn | thirteen
quince | fünfzehn | fifteen
dieciocho | achtzehn | eighteen
veinte | zwanzig | twenty`, `Tengo doce años | Ich bin zwölf Jahre alt | I am twelve years old
Son veinte euros | Das sind zwanzig Euro | That is twenty euros`),
      L('Las decenas', '💯', `treinta | dreißig | thirty
cuarenta | vierzig | forty
cincuenta | fünfzig | fifty
sesenta | sechzig | sixty
ochenta | achtzig | eighty
cien | hundert | hundred`, `Mi abuelo tiene ochenta años | Mein Opa ist achtzig | My grandpa is eighty
Cuesta cincuenta euros | Es kostet fünfzig Euro | It costs fifty euros`),
      L('¿Qué hora es?', '⏰', `la hora | die Uhr | o'clock
el minuto | die Minute | minute
y media | halb | half past
el cuarto | das Viertel | quarter
temprano | früh | early
tarde | spät | late`, `Son las tres | Es ist drei Uhr | It is three o'clock
Llego tarde | Ich komme spät | I am late`),
      L('El calendario', '📅', `el mes | der Monat | month
el año | das Jahr | year
la semana | die Woche | week
el fin de semana | das Wochenende | weekend
el cumpleaños | der Geburtstag | birthday
la fecha | das Datum | date`, `Mi cumpleaños es en mayo | Mein Geburtstag ist im Mai | My birthday is in May
El fin de semana es largo | Das Wochenende ist lang | The weekend is long`),
    ],
  },
  {
    key: 'family', stage: 1, level: 'beginner', title: 'Familia y amigos', subtitle: 'Parientes, amigos, edades y cómo son',
    lessons: [
      L('Mi familia', '👨‍👩‍👧', `la madre | die Mutter | mother
el padre | der Vater | father
el hermano | der Bruder | brother
la hermana | die Schwester | sister
los padres | die Eltern | parents
la familia | die Familie | family`, `Mi hermano es alto | Mein Bruder ist groß | My brother is tall
Quiero a mi familia | Ich liebe meine Familie | I love my family`),
      L('Más parientes', '👵', `la abuela | die Oma | grandma
el abuelo | der Opa | grandpa
el tío | der Onkel | uncle
la tía | die Tante | aunt
el primo | der Cousin | cousin
el hijo | der Sohn | son`, `Mi abuela cocina bien | Meine Oma kocht gut | My grandma cooks well
Tengo un primo | Ich habe einen Cousin | I have a cousin`),
      L('Amigos', '🤝', `el amigo | der Freund | friend
el compañero de clase | der Mitschüler | classmate
el vecino | der Nachbar | neighbour
juntos | zusammen | together
jugar | spielen | to play
visitar | besuchen | to visit`, `Jugamos juntos | Wir spielen zusammen | We play together
Visito a mi amigo | Ich besuche meinen Freund | I visit my friend`),
      L('¿Cómo es?', '😊', `simpático | nett | nice
divertido | lustig | funny
tímido | schüchtern | shy
inteligente | klug | clever
joven | jung | young
viejo | alt | old`, `Mi vecino es simpático | Mein Nachbar ist nett | My neighbour is nice
Ella es muy divertida | Sie ist sehr lustig | She is very funny`),
    ],
  },
  {
    key: 'school', stage: 1, level: 'beginner', title: 'En el colegio', subtitle: 'Clase, materiales, asignaturas y profes',
    lessons: [
      L('La clase', '🏫', `el colegio | die Schule | school
la clase | die Klasse | class
el profesor | der Lehrer | teacher
el alumno | der Schüler | pupil
la pizarra | die Tafel | board
el recreo | die Pause | break`, `El profesor es amable | Der Lehrer ist freundlich | The teacher is kind
Ahora es el recreo | Jetzt ist Pause | Now it is break`),
      L('Materiales', '✏️', `el lápiz | der Bleistift | pencil
el bolígrafo | der Kuli | pen
el cuaderno | das Heft | notebook
la mochila | der Rucksack | backpack
la goma | der Radiergummi | eraser
el libro | das Buch | book`, `Necesito un lápiz | Ich brauche einen Bleistift | I need a pencil
Mi mochila es azul | Mein Rucksack ist blau | My backpack is blue`),
      L('Asignaturas', '📚', `las matemáticas | Mathe | maths
la música | Musik | music
el deporte | Sport | sport
la historia | Geschichte | history
el arte | Kunst | art
la asignatura | das Fach | subject`, `Me gusta la música | Ich mag Musik | I like music
Las matemáticas son fáciles | Mathe ist leicht | Maths is easy`),
      L('Aprender', '🧠', `aprender | lernen | to learn
escribir | schreiben | to write
leer | lesen | to read
preguntar | fragen | to ask
responder | antworten | to answer
el examen | die Prüfung | exam`, `Leo un libro | Ich lese ein Buch | I read a book
Mañana tengo un examen | Morgen habe ich eine Prüfung | Tomorrow I have an exam`),
    ],
  },
  {
    key: 'seasons', stage: 1, level: 'beginner', title: 'Estaciones', subtitle: 'El año, el clima y qué ponerse',
    lessons: [
      L('Las estaciones', '🍂', `la primavera | der Frühling | spring
el verano | der Sommer | summer
el otoño | der Herbst | autumn
el invierno | der Winter | winter
la estación | die Jahreszeit | season
el tiempo | das Wetter | weather`, `En verano hace calor | Im Sommer ist es heiß | In summer it is hot
Me gusta el otoño | Ich mag den Herbst | I like autumn`),
      L('El clima', '☀️', `el sol | die Sonne | sun
la lluvia | der Regen | rain
la nieve | der Schnee | snow
el viento | der Wind | wind
la nube | die Wolke | cloud
la tormenta | das Gewitter | storm`, `Hoy hay mucho viento | Heute ist es sehr windig | Today it is very windy
La nieve es blanca | Der Schnee ist weiß | The snow is white`),
      L('Frío y calor', '🌡️', `caliente | heiß | hot
frío | kalt | cold
cálido | warm | warm
fresco | kühl | cool
llover | regnen | to rain
nevar | schneien | to snow`, `Hoy llueve | Heute regnet es | Today it rains
El agua está fría | Das Wasser ist kalt | The water is cold`),
      L('Qué ponerse', '🧥', `el abrigo | der Mantel | coat
el paraguas | der Regenschirm | umbrella
la bufanda | der Schal | scarf
los guantes | die Handschuhe | gloves
el gorro | die Mütze | hat
las gafas de sol | die Sonnenbrille | sunglasses`, `Llevo un abrigo | Ich trage einen Mantel | I wear a coat
Necesito un paraguas | Ich brauche einen Regenschirm | I need an umbrella`),
    ],
  },
]

export const STAGE1_MORE_INTERMEDIATE: VocabUnit[] = [
  {
    key: 'sports', stage: 1, level: 'intermediate', title: 'Deportes', subtitle: 'Jugar, entrenar, ganar y perder',
    lessons: [
      L('Deportes', '⚽', `el fútbol | der Fußball | football
el tenis | das Tennis | tennis
nadar | schwimmen | to swim
correr | laufen | to run
el equipo | die Mannschaft | team
el partido | das Spiel | match`, `Juego al fútbol | Ich spiele Fußball | I play football
Nuestro equipo es bueno | Unsere Mannschaft ist gut | Our team is good`),
      L('Entrenar', '🏋️', `entrenar | trainieren | to train
el gimnasio | das Fitnessstudio | gym
la pelota | der Ball | ball
saltar | springen | to jump
rápido | schnell | fast
lento | langsam | slow`, `Entreno tres veces por semana | Ich trainiere dreimal pro Woche | I train three times a week
Corre muy rápido | Er läuft sehr schnell | He runs very fast`),
      L('Ganar y perder', '🏆', `ganar | gewinnen | to win
perder | verlieren | to lose
el gol | das Tor | goal
el campeón | der Meister | champion
el premio | der Preis | prize
empatar | unentschieden spielen | to draw`, `Hemos ganado el partido | Wir haben das Spiel gewonnen | We won the match
Él marca un gol | Er schießt ein Tor | He scores a goal`),
      L('Al aire libre', '🚴', `la montaña | der Berg | mountain
escalar | klettern | to climb
el lago | der See | lake
esquiar | Ski fahren | to ski
caminar | wandern | to hike
la playa | der Strand | beach`, `Vamos a la montaña | Wir fahren in die Berge | We go to the mountains
En invierno esquío | Im Winter fahre ich Ski | In winter I ski`),
    ],
  },
  {
    key: 'cooking', stage: 1, level: 'intermediate', title: 'Cocinar', subtitle: 'Ingredientes, recetas y sabores',
    lessons: [
      L('Ingredientes', '🥕', `la harina | das Mehl | flour
el azúcar | der Zucker | sugar
la sal | das Salz | salt
el huevo | das Ei | egg
la mantequilla | die Butter | butter
la cebolla | die Zwiebel | onion`, `Necesito dos huevos | Ich brauche zwei Eier | I need two eggs
Pon un poco de sal | Gib etwas Salz dazu | Add a little salt`),
      L('En la cocina', '🍳', `la sartén | die Pfanne | pan
la olla | der Topf | pot
el cuchillo | das Messer | knife
el horno | der Ofen | oven
la receta | das Rezept | recipe
la cuchara | der Löffel | spoon`, `El pastel está en el horno | Der Kuchen ist im Ofen | The cake is in the oven
¿Tienes la receta? | Hast du das Rezept? | Do you have the recipe?`),
      L('Preparar', '🔪', `cortar | schneiden | to cut
mezclar | mischen | to mix
hervir | kochen | to boil
freír | braten | to fry
hornear | backen | to bake
probar | probieren | to taste`, `Corto las verduras | Ich schneide das Gemüse | I cut the vegetables
Hoy hacemos un pastel | Heute backen wir einen Kuchen | Today we bake a cake`),
      L('Sabores', '😋', `dulce | süß | sweet
salado | salzig | salty
picante | scharf | spicy
amargo | bitter | bitter
delicioso | lecker | delicious
fresco | frisch | fresh`, `La sopa está deliciosa | Die Suppe ist lecker | The soup is delicious
Esto es muy picante | Das ist sehr scharf | This is very spicy`),
    ],
  },
  {
    key: 'party', stage: 1, level: 'intermediate', title: 'Fiestas', subtitle: 'Cumpleaños, invitaciones, regalos y fiestas del año',
    lessons: [
      L('La fiesta', '🎉', `la fiesta | die Party | party
invitar | einladen | to invite
el invitado | der Gast | guest
bailar | tanzen | to dance
celebrar | feiern | to celebrate
la música | die Musik | music`, `Te invito a mi fiesta | Ich lade dich zu meiner Party ein | I invite you to my party
Celebramos juntos | Wir feiern zusammen | We celebrate together`),
      L('Regalos', '🎁', `el regalo | das Geschenk | gift
la tarta | die Torte | cake
la vela | die Kerze | candle
la sorpresa | die Überraschung | surprise
envolver | einpacken | to wrap
felicitar | gratulieren | to congratulate`, `Gracias por el regalo | Danke für das Geschenk | Thanks for the gift
¡Qué sorpresa! | Was für eine Überraschung! | What a surprise!`),
      L('Fiestas del año', '🎄', `la Navidad | Weihnachten | Christmas
el Año Nuevo | Neujahr | New Year
la Pascua | Ostern | Easter
las vacaciones | die Ferien | holidays
los fuegos artificiales | das Feuerwerk | fireworks
la tradición | die Tradition | tradition`, `¡Feliz Navidad! | Frohe Weihnachten! | Merry Christmas!
Me gustan los fuegos artificiales | Ich mag das Feuerwerk | I like the fireworks`),
      L('Buenos deseos', '🥂', `¡Feliz cumpleaños! | Alles Gute zum Geburtstag! | Happy birthday!
¡Salud! | Prost! | Cheers!
¡Enhorabuena! | Herzlichen Glückwunsch! | Congratulations!
¡Buena suerte! | Viel Glück! | Good luck!
¡Que te diviertas! | Viel Spaß! | Have fun!
¡Bienvenido! | Willkommen! | Welcome!`, `Te deseo mucha suerte | Ich wünsche dir viel Glück | I wish you good luck
Bienvenidos a mi casa | Willkommen in meinem Haus | Welcome to my house`),
    ],
  },
  {
    key: 'phone', stage: 1, level: 'intermediate', title: 'Mensajes y llamadas', subtitle: 'El móvil, llamar, escribir y quedar',
    lessons: [
      L('El móvil', '📱', `el móvil | das Handy | mobile phone
la llamada | der Anruf | call
el mensaje | die Nachricht | message
la batería | der Akku | battery
la foto | das Foto | photo
la aplicación | die App | app`, `Mi móvil no tiene batería | Mein Handy hat keinen Akku | My phone has no battery
Te mando una foto | Ich schicke dir ein Foto | I send you a photo`),
      L('Llamar', '📞', `llamar | anrufen | to call
contestar | abnehmen | to answer
colgar | auflegen | to hang up
ocupado | besetzt | busy
el número | die Nummer | number
más tarde | später | later`, `Te llamo más tarde | Ich rufe dich später an | I call you later
¿Cuál es tu número? | Wie ist deine Nummer? | What is your number?`),
      L('Escribir', '💬', `escribir | schreiben | to write
enviar | schicken | to send
recibir | bekommen | to receive
el correo | die E-Mail | email
la contraseña | das Passwort | password
borrar | löschen | to delete`, `Recibo muchos correos | Ich bekomme viele E-Mails | I receive many emails
Escríbeme pronto | Schreib mir bald | Write to me soon`),
      L('Quedar', '📍', `quedar | sich treffen | to meet
la cita | der Termin | appointment
¿Cuándo? | Wann? | When?
¿Dónde? | Wo? | Where?
cancelar | absagen | to cancel
puntual | pünktlich | on time`, `¿Quedamos mañana? | Treffen wir uns morgen? | Shall we meet tomorrow?
Siempre soy puntual | Ich bin immer pünktlich | I am always on time`),
    ],
  },
]
