// ── Vocabulario de las unidades nuevas de Alemán e Inglés (Etapa 1 y Etapa 2) ──
// Cada lección: 6 palabras «español | alemán | inglés» y 2 frases con el mismo formato.
// De aquí salen los ejercicios de los dos cursos (ver stages.ts).
import type { LevelId } from '../../types'

export interface VocabUnit {
  key: string
  stage: 1 | 2 | 3
  level: LevelId
  title: string
  subtitle: string
  lessons: { title: string; emoji: string; words: string; sentences: string }[]
}

const L = (title: string, emoji: string, words: string, sentences: string) => ({ title, emoji, words, sentences })

// ── ETAPA 1 · Fundamentos (se intercalan con las unidades que ya existían) ──
export const STAGE1_BEGINNER: VocabUnit[] = [
  {
    key: 'city', stage: 1, level: 'beginner', title: 'La ciudad', subtitle: 'Lugares, direcciones, transporte y tiendas',
    lessons: [
      L('Lugares', '🏙️', `la estación | der Bahnhof | station
el banco | die Bank | bank
la farmacia | die Apotheke | pharmacy
el parque | der Park | park
el museo | das Museum | museum
la iglesia | die Kirche | church`, `¿Dónde está el banco? | Wo ist die Bank? | Where is the bank?
El parque es bonito | Der Park ist schön | The park is beautiful`),
      L('Direcciones', '🧭', `a la izquierda | links | left
a la derecha | rechts | right
todo recto | geradeaus | straight ahead
cerca | nah | near
lejos | weit | far
la calle | die Straße | street`, `Gira a la derecha | Biegen Sie rechts ab | Turn right
El museo está cerca | Das Museum ist nah | The museum is near`),
      L('Transporte', '🚌', `el autobús | der Bus | bus
el tren | der Zug | train
el coche | das Auto | car
la bicicleta | das Fahrrad | bike
el avión | das Flugzeug | plane
el billete | die Fahrkarte | ticket`, `Voy en tren | Ich fahre mit dem Zug | I go by train
Necesito un billete | Ich brauche eine Fahrkarte | I need a ticket`),
      L('En la tienda', '🛒', `la tienda | der Laden | shop
barato | billig | cheap
caro | teuer | expensive
comprar | kaufen | to buy
pagar | bezahlen | to pay
abierto | geöffnet | open`, `Es muy caro | Das ist sehr teuer | It is very expensive
Quiero pagar | Ich möchte bezahlen | I want to pay`),
    ],
  },
  {
    key: 'home', stage: 1, level: 'beginner', title: 'Casa y animales', subtitle: 'Habitaciones, muebles, tareas y animales',
    lessons: [
      L('Las habitaciones', '🏠', `la cocina | die Küche | kitchen
el baño | das Bad | bathroom
el dormitorio | das Schlafzimmer | bedroom
el salón | das Wohnzimmer | living room
el jardín | der Garten | garden
la puerta | die Tür | door`, `La cocina es grande | Die Küche ist groß | The kitchen is big
Estoy en el jardín | Ich bin im Garten | I am in the garden`),
      L('Los muebles', '🛋️', `la mesa | der Tisch | table
la silla | der Stuhl | chair
la cama | das Bett | bed
el sofá | das Sofa | sofa
la lámpara | die Lampe | lamp
la ventana | das Fenster | window`, `El libro está en la mesa | Das Buch liegt auf dem Tisch | The book is on the table
La cama es cómoda | Das Bett ist bequem | The bed is comfortable`),
      L('Tareas de casa', '🧹', `limpiar | putzen | to clean
cocinar | kochen | to cook
lavar | waschen | to wash
ordenar | aufräumen | to tidy up
la basura | der Müll | rubbish
los platos | das Geschirr | dishes`, `Hoy cocino yo | Heute koche ich | Today I cook
Tengo que limpiar | Ich muss putzen | I have to clean`),
      L('Animales', '🐾', `el caballo | das Pferd | horse
la vaca | die Kuh | cow
el pájaro | der Vogel | bird
el pez | der Fisch | fish
el ratón | die Maus | mouse
el conejo | das Kaninchen | rabbit`, `El pájaro canta | Der Vogel singt | The bird sings
La vaca come hierba | Die Kuh frisst Gras | The cow eats grass`),
    ],
  },
]

export const STAGE1_INTERMEDIATE: VocabUnit[] = [
  {
    key: 'day', stage: 1, level: 'intermediate', title: 'Mi día', subtitle: 'La hora, verbos diarios, comidas y el fin de semana',
    lessons: [
      L('La hora', '⏰', `la hora | die Stunde | hour
el minuto | die Minute | minute
temprano | früh | early
tarde | spät | late
ahora | jetzt | now
el reloj | die Uhr | clock`, `Llego tarde | Ich komme zu spät | I am late
Es temprano | Es ist früh | It is early`),
      L('Verbos de cada día', '🔁', `levantarse | aufstehen | to get up
dormir | schlafen | to sleep
trabajar | arbeiten | to work
leer | lesen | to read
escribir | schreiben | to write
hablar | sprechen | to speak`, `Me levanto a las siete | Ich stehe um sieben auf | I get up at seven
Leo un libro | Ich lese ein Buch | I read a book`),
      L('Comidas del día', '🍽️', `el desayuno | das Frühstück | breakfast
el almuerzo | das Mittagessen | lunch
la cena | das Abendessen | dinner
el huevo | das Ei | egg
la sopa | die Suppe | soup
la fruta | das Obst | fruit`, `El desayuno está listo | Das Frühstück ist fertig | Breakfast is ready
Como sopa | Ich esse Suppe | I eat soup`),
      L('Fin de semana', '🎉', `la fiesta | die Party | party
descansar | sich ausruhen | to rest
visitar | besuchen | to visit
los amigos | die Freunde | friends
el fin de semana | das Wochenende | weekend
el sábado | der Samstag | Saturday`, `El sábado visito a mis amigos | Am Samstag besuche ich meine Freunde | On Saturday I visit my friends
El fin de semana descanso | Am Wochenende ruhe ich mich aus | At the weekend I rest`),
    ],
  },
  {
    key: 'free', stage: 1, level: 'intermediate', title: 'Tiempo libre', subtitle: 'Deportes, música, aficiones y vacaciones',
    lessons: [
      L('Deportes', '⚽', `el fútbol | der Fußball | football
nadar | schwimmen | to swim
correr | laufen | to run
el equipo | die Mannschaft | team
ganar | gewinnen | to win
perder | verlieren | to lose`, `Juego al fútbol | Ich spiele Fußball | I play football
Nuestro equipo gana | Unsere Mannschaft gewinnt | Our team wins`),
      L('Música y cine', '🎬', `la canción | das Lied | song
la película | der Film | film
el cine | das Kino | cinema
cantar | singen | to sing
bailar | tanzen | to dance
la guitarra | die Gitarre | guitar`, `Vamos al cine | Wir gehen ins Kino | We go to the cinema
Ella canta muy bien | Sie singt sehr gut | She sings very well`),
      L('Aficiones', '🎨', `pintar | malen | to paint
el juego | das Spiel | game
la foto | das Foto | photo
viajar | reisen | to travel
la novela | der Roman | novel
el ajedrez | das Schach | chess`, `Me gusta pintar | Ich male gern | I like to paint
Jugamos al ajedrez | Wir spielen Schach | We play chess`),
      L('Vacaciones', '🏖️', `la playa | der Strand | beach
el mar | das Meer | sea
la montaña | der Berg | mountain
la maleta | der Koffer | suitcase
el sol | die Sonne | sun
las vacaciones | der Urlaub | holiday`, `Estoy de vacaciones | Ich bin im Urlaub | I am on holiday
El mar está frío | Das Meer ist kalt | The sea is cold`),
    ],
  },
  {
    key: 'describe', stage: 1, level: 'intermediate', title: 'Describir', subtitle: 'Adjetivos, personalidad, tamaños y comparar',
    lessons: [
      L('Adjetivos', '🎭', `nuevo | neu | new
viejo | alt | old
bonito | schön | beautiful
feo | hässlich | ugly
fácil | einfach | easy
difícil | schwierig | difficult`, `El examen es difícil | Die Prüfung ist schwierig | The exam is difficult
Mi coche es viejo | Mein Auto ist alt | My car is old`),
      L('Personalidad', '😊', `simpático | nett | nice
divertido | lustig | funny
tímido | schüchtern | shy
listo | klug | clever
perezoso | faul | lazy
amable | freundlich | friendly`, `Mi hermano es muy divertido | Mein Bruder ist sehr lustig | My brother is very funny
Ella es tímida | Sie ist schüchtern | She is shy`),
      L('Tamaños y formas', '📏', `grande | groß | big
pequeño | klein | small
largo | lang | long
corto | kurz | short
redondo | rund | round
ancho | breit | wide`, `La mesa es redonda | Der Tisch ist rund | The table is round
El camino es largo | Der Weg ist lang | The way is long`),
      L('Comparar', '⚖️', `más | mehr | more
menos | weniger | less
mejor | besser | better
peor | schlechter | worse
igual | gleich | the same
que (al comparar) | als | than`, `Mi casa es más grande | Mein Haus ist größer | My house is bigger
El té es mejor que el café | Tee ist besser als Kaffee | Tea is better than coffee`),
    ],
  },
]

// ── ETAPA 2 · Avanzado ──
export const STAGE2: VocabUnit[] = [
  {
    key: 'travel', stage: 2, level: 'intermediate', title: 'De viaje', subtitle: 'Aeropuerto, hotel, pedir ayuda y turismo',
    lessons: [
      L('El aeropuerto', '✈️', `el vuelo | der Flug | flight
el pasaporte | der Reisepass | passport
la puerta de embarque | das Gate | gate
el equipaje | das Gepäck | luggage
aterrizar | landen | to land
despegar | starten | to take off`, `Mi vuelo llega tarde | Mein Flug hat Verspätung | My flight is late
Aquí está mi pasaporte | Hier ist mein Reisepass | Here is my passport`),
      L('El hotel', '🏨', `la habitación | das Zimmer | room
la llave | der Schlüssel | key
reservar | reservieren | to book
la recepción | die Rezeption | reception
el ascensor | der Aufzug | lift
la noche | die Nacht | night`, `Tengo una reserva | Ich habe eine Reservierung | I have a reservation
La habitación es tranquila | Das Zimmer ist ruhig | The room is quiet`),
      L('Pedir ayuda', '🆘', `ayudar | helfen | to help
el mapa | die Karte | map
la policía | die Polizei | police
urgente | dringend | urgent
la dirección | die Adresse | address
preguntar | fragen | to ask`, `¿Puede ayudarme? | Können Sie mir helfen? | Can you help me?
Busco esta dirección | Ich suche diese Adresse | I am looking for this address`),
      L('Turismo', '📸', `el castillo | das Schloss | castle
la entrada | der Eintritt | admission
el guía | der Reiseführer | guide
la vista | die Aussicht | view
el puente | die Brücke | bridge
el centro | die Innenstadt | city centre`, `La vista es increíble | Die Aussicht ist toll | The view is amazing
Visitamos el castillo | Wir besichtigen das Schloss | We visit the castle`),
    ],
  },
  {
    key: 'food', stage: 2, level: 'intermediate', title: 'En el restaurante', subtitle: 'Pedir, bebidas, postres y la cuenta',
    lessons: [
      L('Pedir la comida', '🍽️', `la carta | die Speisekarte | menu
el camarero | der Kellner | waiter
pedir | bestellen | to order
el plato | das Gericht | dish
la carne | das Fleisch | meat
vegetariano | vegetarisch | vegetarian`, `Quisiera pedir | Ich möchte bestellen | I would like to order
La carta, por favor | Die Speisekarte bitte | The menu please`),
      L('Bebidas', '🥤', `el zumo | der Saft | juice
el té | der Tee | tea
la cerveza | das Bier | beer
el vino | der Wein | wine
el vaso | das Glas | glass
el azúcar | der Zucker | sugar`, `Un vaso de agua, por favor | Ein Glas Wasser bitte | A glass of water please
Bebo té sin azúcar | Ich trinke Tee ohne Zucker | I drink tea without sugar`),
      L('Postres', '🍰', `el pastel | der Kuchen | cake
el helado | das Eis | ice cream
el chocolate | die Schokolade | chocolate
dulce | süß | sweet
la nata | die Sahne | cream
delicioso | lecker | delicious`, `El pastel está delicioso | Der Kuchen ist lecker | The cake is delicious
Quiero un helado | Ich möchte ein Eis | I want an ice cream`),
      L('La cuenta', '💶', `la cuenta | die Rechnung | bill
la propina | das Trinkgeld | tip
la tarjeta de crédito | die Kreditkarte | credit card
en efectivo | bar | in cash
el cambio | das Wechselgeld | change
juntos | zusammen | together`, `La cuenta, por favor | Die Rechnung bitte | The bill please
¿Puedo pagar con tarjeta? | Kann ich mit Karte zahlen? | Can I pay by card?`),
    ],
  },
  {
    key: 'health', stage: 2, level: 'intermediate', title: 'La salud', subtitle: 'Médico, farmacia, síntomas y hábitos sanos',
    lessons: [
      L('En el médico', '🩺', `el médico | der Arzt | doctor
la cita | der Termin | appointment
el hospital | das Krankenhaus | hospital
enfermo | krank | ill
sano | gesund | healthy
la enfermera | die Krankenschwester | nurse`, `Necesito una cita | Ich brauche einen Termin | I need an appointment
Estoy enfermo | Ich bin krank | I am ill`),
      L('La farmacia', '💊', `la pastilla | die Tablette | pill
la receta | das Rezept | prescription
la crema | die Creme | ointment
el jarabe para la tos | der Hustensaft | cough syrup
la tirita | das Pflaster | plaster
tomar | nehmen | to take`, `Tome una pastilla al día | Nehmen Sie eine Tablette pro Tag | Take one pill a day
Tengo una receta | Ich habe ein Rezept | I have a prescription`),
      L('Síntomas', '🤒', `la fiebre | das Fieber | fever
la tos | der Husten | cough
el dolor | der Schmerz | pain
el resfriado | die Erkältung | cold
cansado | müde | tired
mareado | schwindelig | dizzy`, `Tengo fiebre | Ich habe Fieber | I have a fever
Estoy muy cansado | Ich bin sehr müde | I am very tired`),
      L('Hábitos sanos', '🥗', `el deporte | der Sport | exercise
la verdura | das Gemüse | vegetables
la pausa | die Pause | break
fumar | rauchen | to smoke
la alimentación | die Ernährung | diet
pasear | spazieren gehen | to go for a walk`, `Como mucha verdura | Ich esse viel Gemüse | I eat a lot of vegetables
No fumo | Ich rauche nicht | I do not smoke`),
    ],
  },
  {
    key: 'work', stage: 2, level: 'intermediate', title: 'El trabajo', subtitle: 'Profesiones, oficina, reuniones y entrevistas',
    lessons: [
      L('Profesiones', '👩‍⚕️', `el profesor | der Lehrer | teacher
el cocinero | der Koch | cook
el abogado | der Anwalt | lawyer
el ingeniero | der Ingenieur | engineer
el policía | der Polizist | police officer
el vendedor | der Verkäufer | salesperson`, `Mi madre es profesora | Meine Mutter ist Lehrerin | My mother is a teacher
Quiero ser ingeniero | Ich möchte Ingenieur werden | I want to be an engineer`),
      L('La oficina', '🏢', `el jefe | der Chef | boss
el compañero | der Kollege | colleague
el escritorio | der Schreibtisch | desk
la impresora | der Drucker | printer
el correo electrónico | die E-Mail | email
el ordenador | der Computer | computer`, `Mi jefe es simpático | Mein Chef ist nett | My boss is nice
Escribo un correo | Ich schreibe eine E-Mail | I write an email`),
      L('Reuniones', '📊', `la reunión | die Besprechung | meeting
el proyecto | das Projekt | project
el plazo | die Frist | deadline
la idea | die Idee | idea
decidir | entscheiden | to decide
presentar | präsentieren | to present`, `La reunión empieza a las diez | Die Besprechung beginnt um zehn | The meeting starts at ten
Tengo una idea | Ich habe eine Idee | I have an idea`),
      L('La entrevista', '🤝', `la experiencia | die Erfahrung | experience
el sueldo | das Gehalt | salary
el currículum | der Lebenslauf | CV
la empresa | die Firma | company
el puesto | die Stelle | position
el punto fuerte | die Stärke | strength`, `Tengo mucha experiencia | Ich habe viel Erfahrung | I have a lot of experience
Trabajo en una empresa grande | Ich arbeite in einer großen Firma | I work in a big company`),
    ],
  },
  {
    key: 'study', stage: 2, level: 'intermediate', title: 'Estudios', subtitle: 'Escuela, asignaturas, exámenes y universidad',
    lessons: [
      L('La escuela', '🏫', `la escuela | die Schule | school
el alumno | der Schüler | pupil
la clase | die Klasse | class
el cuaderno | das Heft | notebook
el lápiz | der Bleistift | pencil
los deberes | die Hausaufgaben | homework`, `Hago los deberes | Ich mache die Hausaufgaben | I do my homework
La escuela empieza a las ocho | Die Schule beginnt um acht | School starts at eight`),
      L('Asignaturas', '📚', `las matemáticas | die Mathematik | maths
la historia | die Geschichte | history
la biología | die Biologie | biology
el arte | die Kunst | art
la química | die Chemie | chemistry
los idiomas | die Sprachen | languages`, `Me gusta la historia | Ich mag Geschichte | I like history
Las matemáticas son difíciles | Mathe ist schwer | Maths is hard`),
      L('Exámenes', '📝', `el examen | die Prüfung | exam
aprobar | bestehen | to pass
suspender | durchfallen | to fail
la nota | die Note | grade
estudiar | lernen | to study
la pregunta | die Frage | question`, `Mañana tengo un examen | Morgen habe ich eine Prüfung | Tomorrow I have an exam
He aprobado el examen | Ich habe die Prüfung bestanden | I passed the exam`),
      L('La universidad', '🎓', `la universidad | die Universität | university
la carrera | das Studium | degree
la biblioteca | die Bibliothek | library
el estudiante | der Student | student
la beca | das Stipendium | scholarship
el título | der Abschluss | diploma`, `Estudio en la universidad | Ich studiere an der Universität | I study at university
La biblioteca está abierta | Die Bibliothek ist geöffnet | The library is open`),
    ],
  },
  {
    key: 'nature', stage: 2, level: 'advanced', title: 'Naturaleza', subtitle: 'Paisajes, clima, animales salvajes y medio ambiente',
    lessons: [
      L('Paisajes', '🏞️', `el río | der Fluss | river
el lago | der See | lake
el bosque | der Wald | forest
la isla | die Insel | island
el desierto | die Wüste | desert
el valle | das Tal | valley`, `Nadamos en el lago | Wir schwimmen im See | We swim in the lake
El bosque es muy grande | Der Wald ist sehr groß | The forest is very big`),
      L('El clima', '🌦️', `la lluvia | der Regen | rain
la nieve | der Schnee | snow
el viento | der Wind | wind
la tormenta | das Gewitter | storm
la nube | die Wolke | cloud
húmedo | feucht | humid`, `Mañana va a llover | Morgen regnet es | It will rain tomorrow
Hace mucho viento | Es ist sehr windig | It is very windy`),
      L('Animales salvajes', '🦁', `el león | der Löwe | lion
el oso | der Bär | bear
el lobo | der Wolf | wolf
el elefante | der Elefant | elephant
la serpiente | die Schlange | snake
el zorro | der Fuchs | fox`, `El zorro es muy listo | Der Fuchs ist sehr klug | The fox is very clever
Los osos viven en el bosque | Bären leben im Wald | Bears live in the forest`),
      L('Medio ambiente', '♻️', `reciclar | recyceln | to recycle
la energía | die Energie | energy
la contaminación | die Verschmutzung | pollution
proteger | schützen | to protect
el plástico | das Plastik | plastic
el planeta | der Planet | planet`, `Tenemos que proteger el planeta | Wir müssen den Planeten schützen | We must protect the planet
Reciclo el plástico | Ich recycle Plastik | I recycle plastic`),
    ],
  },
  {
    key: 'tech', stage: 2, level: 'advanced', title: 'Tecnología', subtitle: 'Ordenador, internet, teléfono y redes sociales',
    lessons: [
      L('El ordenador', '💻', `el teclado | die Tastatur | keyboard
la pantalla | der Bildschirm | screen
el archivo | die Datei | file
guardar | speichern | to save
borrar | löschen | to delete
descargar | herunterladen | to download`, `Guarda el archivo | Speichere die Datei | Save the file
Mi pantalla está rota | Mein Bildschirm ist kaputt | My screen is broken`),
      L('Internet', '🌐', `la contraseña | das Passwort | password
la página web | die Webseite | website
buscar | suchen | to search
la red | das Netz | network
la conexión | die Verbindung | connection
el enlace | der Link | link`, `Olvidé mi contraseña | Ich habe mein Passwort vergessen | I forgot my password
No hay conexión | Es gibt keine Verbindung | There is no connection`),
      L('El teléfono', '📱', `llamar | anrufen | to call
el mensaje | die Nachricht | message
la batería | der Akku | battery
cargar | aufladen | to charge
el número | die Nummer | number
la aplicación | die App | app`, `Te llamo mañana | Ich rufe dich morgen an | I will call you tomorrow
Mi batería está vacía | Mein Akku ist leer | My battery is empty`),
      L('Redes sociales', '💬', `compartir | teilen | to share
el vídeo | das Video | video
seguir | folgen | to follow
publicar | posten | to post
el comentario | der Kommentar | comment
el seguidor | der Follower | follower`, `Comparto una foto | Ich teile ein Foto | I share a photo
Te sigo en internet | Ich folge dir im Internet | I follow you online`),
    ],
  },
  {
    key: 'shopping', stage: 2, level: 'advanced', title: 'De compras', subtitle: 'Ropa y tallas, dinero, supermercado y devoluciones',
    lessons: [
      L('Ropa y tallas', '👗', `la talla | die Größe | size
probarse | anprobieren | to try on
el vestido | das Kleid | dress
la falda | der Rock | skirt
el abrigo | der Mantel | coat
el probador | die Umkleidekabine | fitting room`, `¿Puedo probármelo? | Kann ich das anprobieren? | Can I try it on?
Necesito una talla más grande | Ich brauche eine größere Größe | I need a bigger size`),
      L('El dinero', '💰', `el dinero | das Geld | money
el precio | der Preis | price
la oferta | das Angebot | offer
gastar | ausgeben | to spend
ahorrar | sparen | to save money
el descuento | der Rabatt | discount`, `¿Cuánto cuesta? | Wie viel kostet das? | How much is it?
Ahorro dinero | Ich spare Geld | I save money`),
      L('El supermercado', '🛍️', `la bolsa | die Tüte | bag
el carrito | der Einkaufswagen | trolley
la caja | die Kasse | checkout
el kilo | das Kilo | kilo
fresco | frisch | fresh
la lista de la compra | die Einkaufsliste | shopping list`, `Un kilo de manzanas, por favor | Ein Kilo Äpfel bitte | A kilo of apples please
El pan está fresco | Das Brot ist frisch | The bread is fresh`),
      L('Devoluciones', '🔄', `devolver | zurückgeben | to return
el recibo | der Kassenbon | receipt
roto | kaputt | broken
cambiar | umtauschen | to exchange
la garantía | die Garantie | warranty
el reembolso | die Rückerstattung | refund`, `Quiero devolver esto | Ich möchte das zurückgeben | I want to return this
Aquí está el recibo | Hier ist der Kassenbon | Here is the receipt`),
    ],
  },
  {
    key: 'feelings', stage: 2, level: 'advanced', title: 'Sentimientos y opiniones', subtitle: 'Emociones, relaciones, opiniones y planes',
    lessons: [
      L('Emociones', '😍', `contento | froh | glad
enfadado | wütend | angry
nervioso | nervös | nervous
sorprendido | überrascht | surprised
aburrido | gelangweilt | bored
orgulloso | stolz | proud`, `Estoy orgulloso de ti | Ich bin stolz auf dich | I am proud of you
¿Por qué estás enfadado? | Warum bist du wütend? | Why are you angry?`),
      L('Relaciones', '❤️', `la pareja | der Partner | partner
casarse | heiraten | to get married
la boda | die Hochzeit | wedding
el vecino | der Nachbar | neighbour
confiar | vertrauen | to trust
echar de menos | vermissen | to miss`, `Te echo de menos | Ich vermisse dich | I miss you
Mi vecino es muy amable | Mein Nachbar ist sehr freundlich | My neighbour is very friendly`),
      L('Opiniones', '💭', `creo que | ich glaube | I think
de acuerdo | einverstanden | agreed
la opinión | die Meinung | opinion
en mi opinión | meiner Meinung nach | in my opinion
tener razón | recht haben | to be right
quizás | vielleicht | maybe`, `Tienes razón | Du hast recht | You are right
No estoy de acuerdo | Ich bin nicht einverstanden | I do not agree`),
      L('Planes y deseos', '🌟', `el sueño | der Traum | dream
el plan | der Plan | plan
esperar (desear) | hoffen | to hope
el futuro | die Zukunft | future
algún día | eines Tages | one day
el deseo | der Wunsch | wish`, `Espero que sí | Ich hoffe es | I hope so
Algún día viajaré a Japón | Eines Tages reise ich nach Japan | One day I will travel to Japan`),
    ],
  },
  {
    key: 'society', stage: 2, level: 'advanced', title: 'Sociedad y cultura', subtitle: 'Noticias, política, cultura e historia',
    lessons: [
      L('Noticias', '📰', `las noticias | die Nachrichten | news
el periódico | die Zeitung | newspaper
el artículo | der Artikel | article
el periodista | der Journalist | journalist
informar | berichten | to report
el titular | die Schlagzeile | headline`, `Leo el periódico cada día | Ich lese jeden Tag die Zeitung | I read the newspaper every day
¿Has visto las noticias? | Hast du die Nachrichten gesehen? | Have you seen the news?`),
      L('Política', '🏛️', `el gobierno | die Regierung | government
la ley | das Gesetz | law
votar | wählen | to vote
las elecciones | die Wahlen | elections
el país | das Land | country
la libertad | die Freiheit | freedom`, `Mañana voto | Morgen wähle ich | Tomorrow I vote
El gobierno cambia la ley | Die Regierung ändert das Gesetz | The government changes the law`),
      L('Cultura', '🎭', `el teatro | das Theater | theatre
la exposición | die Ausstellung | exhibition
el escritor | der Schriftsteller | writer
el cuadro | das Gemälde | painting
la tradición | die Tradition | tradition
el concierto | das Konzert | concert`, `Vamos al teatro esta noche | Wir gehen heute Abend ins Theater | We are going to the theatre tonight
Es una vieja tradición | Das ist eine alte Tradition | It is an old tradition`),
      L('Historia', '🏺', `el siglo | das Jahrhundert | century
la guerra | der Krieg | war
la paz | der Frieden | peace
el rey | der König | king
antiguo | antik | ancient
descubrir | entdecken | to discover`, `Fue hace un siglo | Das war vor einem Jahrhundert | That was a century ago
Queremos la paz | Wir wollen Frieden | We want peace`),
    ],
  },
  {
    key: 'expert', stage: 2, level: 'advanced', title: 'Conversación experta', subtitle: 'Conectores, expresiones, pasado y futuro',
    lessons: [
      L('Conectores', '🔗', `pero | aber | but
porque | weil | because
aunque | obwohl | although
entonces | dann | then
además | außerdem | moreover
sin embargo | trotzdem | however`, `Me quedo en casa porque llueve | Ich bleibe zu Hause weil es regnet | I stay at home because it is raining
Es caro pero bueno | Es ist teuer aber gut | It is expensive but good`),
      L('Expresiones', '💬', `¡Qué pena! | Wie schade! | What a pity!
¡No pasa nada! | Kein Problem! | No problem!
¡Buena suerte! | Viel Glück! | Good luck!
¡Que aproveche! | Guten Appetit! | Enjoy your meal!
¡Salud! | Prost! | Cheers!
¡Ánimo! | Kopf hoch! | Cheer up!`, `¡Buena suerte en el examen! | Viel Glück bei der Prüfung! | Good luck in the exam!
No pasa nada, de verdad | Kein Problem, wirklich | No problem, really`),
      L('Hablar del pasado', '⏪', `ayer | gestern | yesterday
la semana pasada | letzte Woche | last week
hace dos años | vor zwei Jahren | two years ago
estuve | ich war | I was
tuve | ich hatte | I had
vi | ich sah | I saw`, `Ayer estuve en Berlín | Gestern war ich in Berlin | Yesterday I was in Berlin
La semana pasada vi una película | Letzte Woche habe ich einen Film gesehen | Last week I saw a film`),
      L('Hablar del futuro', '⏩', `pronto | bald | soon
el año que viene | nächstes Jahr | next year
más tarde | später | later
la próxima vez | nächstes Mal | next time
dentro de poco | in Kürze | shortly
voy a (futuro) | ich werde | I am going to`, `Hasta pronto | Bis bald | See you soon
El año que viene aprenderé alemán | Nächstes Jahr werde ich Deutsch lernen | Next year I will learn German`),
    ],
  },
]
