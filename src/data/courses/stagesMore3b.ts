// ── Alemán e Inglés: Etapa 3 (Experto), parte 2 ──
import type { VocabUnit } from './stagesData'

const L = (title: string, emoji: string, words: string, sentences: string) => ({ title, emoji, words, sentences })

export const STAGE3_B: VocabUnit[] = [
  {
    key: 'justice', stage: 3, level: 'advanced', title: 'Justicia', subtitle: 'El juicio, delitos, abogados y derechos',
    lessons: [
      L('El juicio', '⚖️', `el juicio | der Prozess | trial
el juez | der Richter | judge
el tribunal | das Gericht | court
la sentencia | das Urteil | verdict
culpable | schuldig | guilty
inocente | unschuldig | innocent`, `El juez dicta la sentencia | Der Richter spricht das Urteil | The judge delivers the verdict
El acusado es inocente | Der Angeklagte ist unschuldig | The accused is innocent`),
      L('Delitos', '🚨', `el delito | das Verbrechen | crime
el robo | der Diebstahl | theft
la estafa | der Betrug | fraud
el sospechoso | der Verdächtige | suspect
detener | festnehmen | to arrest
la cárcel | das Gefängnis | prison`, `La policía detiene al sospechoso | Die Polizei nimmt den Verdächtigen fest | The police arrest the suspect
Fue a la cárcel | Er kam ins Gefängnis | He went to prison`),
      L('Abogados', '💼', `el abogado | der Anwalt | lawyer
defender | verteidigen | to defend
la prueba | der Beweis | evidence
acusar | anklagen | to accuse
la multa | die Strafe | fine
el delito leve | das Vergehen | offence`, `Mi abogado me defiende | Mein Anwalt verteidigt mich | My lawyer defends me
No hay pruebas | Es gibt keine Beweise | There is no evidence`),
      L('Derechos', '📜', `los derechos humanos | die Menschenrechte | human rights
la igualdad | die Gleichheit | equality
la justicia | die Gerechtigkeit | justice
la constitución | die Verfassung | constitution
la víctima | das Opfer | victim
justo | gerecht | fair`, `Todos tenemos los mismos derechos | Wir haben alle die gleichen Rechte | We all have the same rights
No es justo | Das ist nicht gerecht | It is not fair`),
    ],
  },
  {
    key: 'space', stage: 3, level: 'advanced', title: 'El espacio', subtitle: 'Planetas, estrellas, viajes espaciales y el universo',
    lessons: [
      L('Planetas', '🪐', `el sistema solar | das Sonnensystem | solar system
la Tierra | die Erde | Earth
la Luna | der Mond | Moon
Marte | der Mars | Mars
la órbita | die Umlaufbahn | orbit
girar | sich drehen | to turn`, `La Tierra gira alrededor del Sol | Die Erde dreht sich um die Sonne | The Earth turns around the Sun
Marte es rojo | Der Mars ist rot | Mars is red`),
      L('Estrellas', '✨', `la estrella | der Stern | star
la galaxia | die Galaxie | galaxy
el cometa | der Komet | comet
el telescopio | das Teleskop | telescope
brillar | leuchten | to shine
el cielo | der Himmel | sky`, `Las estrellas brillan en el cielo | Die Sterne leuchten am Himmel | The stars shine in the sky
Miro por el telescopio | Ich schaue durch das Teleskop | I look through the telescope`),
      L('Viajes espaciales', '🚀', `el astronauta | der Astronaut | astronaut
el cohete | die Rakete | rocket
la nave espacial | das Raumschiff | spaceship
lanzar | starten | to launch
la estación espacial | die Raumstation | space station
la gravedad | die Schwerkraft | gravity`, `El cohete despega mañana | Die Rakete startet morgen | The rocket launches tomorrow
No hay gravedad en el espacio | Im Weltraum gibt es keine Schwerkraft | There is no gravity in space`),
      L('El universo', '🌌', `el universo | das Universum | universe
el agujero negro | das Schwarze Loch | black hole
infinito | unendlich | infinite
la distancia | die Entfernung | distance
la vida | das Leben | life
el misterio | das Rätsel | mystery`, `El universo es enorme | Das Universum ist riesig | The universe is huge
¿Hay vida en otros planetas? | Gibt es Leben auf anderen Planeten? | Is there life on other planets?`),
    ],
  },
  {
    key: 'architecture', stage: 3, level: 'advanced', title: 'Ciudad y arquitectura', subtitle: 'Edificios, construir, urbanismo y transporte público',
    lessons: [
      L('Edificios', '🏙️', `el edificio | das Gebäude | building
el rascacielos | der Wolkenkratzer | skyscraper
el puente | die Brücke | bridge
la torre | der Turm | tower
la plaza | der Platz | square
la fachada | die Fassade | facade`, `El puente es muy antiguo | Die Brücke ist sehr alt | The bridge is very old
Hay un rascacielos nuevo | Es gibt einen neuen Wolkenkratzer | There is a new skyscraper`),
      L('Construir', '🏗️', `el arquitecto | der Architekt | architect
el plano | der Plan | plan
la obra | die Baustelle | building site
el hormigón | der Beton | concrete
diseñar | entwerfen | to design
reformar | renovieren | to renovate`, `La arquitecta diseña un museo | Die Architektin entwirft ein Museum | The architect designs a museum
Reforman la estación | Sie renovieren den Bahnhof | They renovate the station`),
      L('Urbanismo', '🗺️', `el centro | die Innenstadt | city centre
la zona peatonal | die Fußgängerzone | pedestrian zone
el tráfico | der Verkehr | traffic
el atasco | der Stau | traffic jam
el habitante | der Einwohner | inhabitant
la vivienda | der Wohnraum | housing`, `Hay mucho tráfico en el centro | In der Innenstadt gibt es viel Verkehr | There is a lot of traffic in the city centre
Estamos en un atasco | Wir stehen im Stau | We are stuck in a traffic jam`),
      L('Transporte público', '🚇', `el metro | die U-Bahn | underground
el tranvía | die Straßenbahn | tram
la línea | die Linie | line
transbordar | umsteigen | to change
el abono | die Monatskarte | monthly pass
el andén | der Bahnsteig | platform`, `Tengo que transbordar en la próxima parada | Ich muss an der nächsten Haltestelle umsteigen | I have to change at the next stop
El tranvía llega al andén dos | Die Straßenbahn kommt an Bahnsteig zwei | The tram arrives at platform two`),
    ],
  },
  {
    key: 'philosophy', stage: 3, level: 'advanced', title: 'Ideas y filosofía', subtitle: 'Pensar, opinar, valores y grandes preguntas',
    lessons: [
      L('Pensar', '🤔', `pensar | denken | to think
la idea | die Idee | idea
la razón | die Vernunft | reason
dudar | zweifeln | to doubt
la verdad | die Wahrheit | truth
la mentira | die Lüge | lie`, `Pienso luego existo | Ich denke, also bin ich | I think, therefore I am
Dime la verdad | Sag mir die Wahrheit | Tell me the truth`),
      L('Opinar', '💭', `la opinión | die Meinung | opinion
en mi opinión | meiner Meinung nach | in my opinion
por un lado | einerseits | on the one hand
por otro lado | andererseits | on the other hand
sin embargo | jedoch | however
por lo tanto | deshalb | therefore`, `En mi opinión es un error | Meiner Meinung nach ist das ein Fehler | In my opinion it is a mistake
Sin embargo tienes razón | Du hast jedoch recht | However you are right`),
      L('Valores', '💎', `el valor | der Wert | value
la honestidad | die Ehrlichkeit | honesty
la responsabilidad | die Verantwortung | responsibility
la solidaridad | die Solidarität | solidarity
la tolerancia | die Toleranz | tolerance
la dignidad | die Würde | dignity`, `La honestidad es importante | Ehrlichkeit ist wichtig | Honesty is important
Necesitamos más tolerancia | Wir brauchen mehr Toleranz | We need more tolerance`),
      L('Grandes preguntas', '🌌', `el sentido | der Sinn | meaning
la existencia | die Existenz | existence
la felicidad | das Glück | happiness
la conciencia | das Bewusstsein | consciousness
el destino | das Schicksal | fate
la sabiduría | die Weisheit | wisdom`, `¿Cuál es el sentido de la vida? | Was ist der Sinn des Lebens? | What is the meaning of life?
La felicidad no se compra | Glück kann man nicht kaufen | Happiness cannot be bought`),
    ],
  },
  {
    key: 'ai', stage: 3, level: 'advanced', title: 'Tecnología del futuro', subtitle: 'Inteligencia artificial, robots, datos y seguridad',
    lessons: [
      L('Inteligencia artificial', '🤖', `la inteligencia artificial | die künstliche Intelligenz | artificial intelligence
el algoritmo | der Algorithmus | algorithm
aprender | lernen | to learn
la máquina | die Maschine | machine
automático | automatisch | automatic
el modelo | das Modell | model`, `La máquina aprende sola | Die Maschine lernt allein | The machine learns by itself
El algoritmo es muy rápido | Der Algorithmus ist sehr schnell | The algorithm is very fast`),
      L('Robots', '🦾', `el robot | der Roboter | robot
el sensor | der Sensor | sensor
programar | programmieren | to program
la batería | die Batterie | battery
moverse | sich bewegen | to move
controlar | steuern | to control`, `El robot se mueve solo | Der Roboter bewegt sich allein | The robot moves by itself
Programo el robot | Ich programmiere den Roboter | I program the robot`),
      L('Datos', '💾', `los datos | die Daten | data
la nube | die Cloud | cloud
guardar | speichern | to save
el archivo | die Datei | file
la red | das Netzwerk | network
el servidor | der Server | server`, `Guardo el archivo en la nube | Ich speichere die Datei in der Cloud | I save the file in the cloud
El servidor no funciona | Der Server funktioniert nicht | The server does not work`),
      L('Seguridad', '🔐', `la seguridad | die Sicherheit | security
el virus | der Virus | virus
el pirata informático | der Hacker | hacker
la privacidad | die Privatsphäre | privacy
proteger | schützen | to protect
la actualización | das Update | update`, `Protege tus datos | Schütze deine Daten | Protect your data
Instala la actualización | Installiere das Update | Install the update`),
    ],
  },
  {
    key: 'idioms', stage: 3, level: 'advanced', title: 'Expresiones', subtitle: 'Frases hechas para hablar como un nativo',
    lessons: [
      L('Frases del día a día', '💬', `¡No pasa nada! | Kein Problem! | No worries!
¡Qué rollo! | Wie langweilig! | How boring!
¡Ni idea! | Keine Ahnung! | No idea!
¡Ojalá! | Hoffentlich! | Hopefully!
¡Claro que sí! | Na klar! | Of course!
¡Qué pena! | Wie schade! | What a pity!`, `No tengo ni idea | Ich habe keine Ahnung | I have no idea
Qué pena que no vengas | Schade, dass du nicht kommst | What a pity you are not coming`),
      L('Expresiones con animales', '🐷', `tener suerte | Schwein haben | to be lucky
un gallina | ein Angsthase | a scaredy-cat
estar como pez en el agua | sich pudelwohl fühlen | to feel at home
llueve a cántaros | es regnet in Strömen | it is raining cats and dogs
matar dos pájaros de un tiro | zwei Fliegen mit einer Klappe schlagen | to kill two birds with one stone
un ratón de biblioteca | eine Leseratte | a bookworm`, `Hoy he tenido suerte | Heute habe ich Schwein gehabt | Today I was lucky
Mi hermana es un ratón de biblioteca | Meine Schwester ist eine Leseratte | My sister is a bookworm`),
      L('Refranes', '📜', `la práctica hace al maestro | Übung macht den Meister | practice makes perfect
más vale tarde que nunca | besser spät als nie | better late than never
el tiempo es oro | Zeit ist Geld | time is money
poco a poco | Schritt für Schritt | step by step
al pan, pan | Klartext reden | to call a spade a spade
quien busca, encuentra | wer sucht, der findet | seek and you shall find`, `Más vale tarde que nunca | Besser spät als nie | Better late than never
La práctica hace al maestro | Übung macht den Meister | Practice makes perfect`),
      L('Hablar con gracia', '😄', `tomar el pelo | auf den Arm nehmen | to pull someone's leg
estar en las nubes | mit dem Kopf in den Wolken sein | to have your head in the clouds
costar un ojo de la cara | ein Vermögen kosten | to cost an arm and a leg
no tener pelos en la lengua | kein Blatt vor den Mund nehmen | to not mince words
meter la pata | ins Fettnäpfchen treten | to put your foot in it
ser pan comido | ein Kinderspiel sein | to be a piece of cake`, `Me estás tomando el pelo | Du nimmst mich auf den Arm | You are pulling my leg
Este examen es pan comido | Diese Prüfung ist ein Kinderspiel | This exam is a piece of cake`),
    ],
  },
  {
    key: 'formal', stage: 3, level: 'advanced', title: 'Escribir formal', subtitle: 'Cartas, correos formales, solicitudes y despedidas',
    lessons: [
      L('Saludos formales', '✉️', `Estimado señor | Sehr geehrter Herr | Dear Sir
Estimada señora | Sehr geehrte Frau | Dear Madam
A quien corresponda | Sehr geehrte Damen und Herren | To whom it may concern
el asunto | der Betreff | subject
la carta | der Brief | letter
el remitente | der Absender | sender`, `Le escribo por el siguiente asunto | Ich schreibe Ihnen wegen folgender Angelegenheit | I am writing regarding the following matter
Gracias por su carta | Vielen Dank für Ihren Brief | Thank you for your letter`),
      L('Pedir algo', '🙏', `solicitar | beantragen | to request
adjuntar | anhängen | to attach
el documento | das Dokument | document
le agradecería | ich wäre Ihnen dankbar | I would be grateful
la información | die Auskunft | information
confirmar | bestätigen | to confirm`, `Adjunto el documento | Im Anhang finden Sie das Dokument | Please find the document attached
¿Podría confirmar la fecha? | Könnten Sie das Datum bestätigen? | Could you confirm the date?`),
      L('Quejas formales', '📮', `la reclamación | die Reklamation | complaint
el reembolso | die Rückerstattung | refund
insatisfecho | unzufrieden | dissatisfied
lamentablemente | leider | unfortunately
el pedido | die Bestellung | order
defectuoso | fehlerhaft | faulty`, `Lamentablemente el producto es defectuoso | Leider ist das Produkt fehlerhaft | Unfortunately the product is faulty
Solicito un reembolso | Ich bitte um eine Rückerstattung | I request a refund`),
      L('Despedidas formales', '🖊️', `Atentamente | Mit freundlichen Grüßen | Yours sincerely
Un cordial saludo | Viele Grüße | Kind regards
quedo a la espera | ich freue mich auf Ihre Antwort | I look forward to hearing from you
de antemano | im Voraus | in advance
la firma | die Unterschrift | signature
la respuesta | die Antwort | reply`, `Gracias de antemano | Vielen Dank im Voraus | Thank you in advance
Quedo a la espera de su respuesta | Ich freue mich auf Ihre Antwort | I look forward to your reply`),
    ],
  },
  {
    key: 'negotiation', stage: 3, level: 'advanced', title: 'Negociar', subtitle: 'Ofertas, condiciones, ceder y cerrar un trato',
    lessons: [
      L('La oferta', '🤝', `negociar | verhandeln | to negotiate
la oferta | das Angebot | offer
la contraoferta | das Gegenangebot | counteroffer
aceptar | annehmen | to accept
rechazar | ablehnen | to reject
el trato | der Deal | deal`, `Aceptamos su oferta | Wir nehmen Ihr Angebot an | We accept your offer
Tenemos que negociar el precio | Wir müssen über den Preis verhandeln | We have to negotiate the price`),
      L('Condiciones', '📋', `la condición | die Bedingung | condition
el plazo de entrega | die Lieferzeit | delivery time
la garantía | die Garantie | warranty
el pago | die Zahlung | payment
mensual | monatlich | monthly
la cláusula | die Klausel | clause`, `¿Cuáles son las condiciones de pago? | Was sind die Zahlungsbedingungen? | What are the payment terms?
La garantía dura dos años | Die Garantie dauert zwei Jahre | The warranty lasts two years`),
      L('Ceder', '⚖️', `el compromiso | der Kompromiss | compromise
ceder | nachgeben | to give in
razonable | vernünftig | reasonable
la ventaja | der Vorteil | advantage
la desventaja | der Nachteil | disadvantage
flexible | flexibel | flexible`, `Buscamos un compromiso | Wir suchen einen Kompromiss | We are looking for a compromise
Su propuesta es razonable | Ihr Vorschlag ist vernünftig | Your proposal is reasonable`),
      L('Cerrar el trato', '✅', `cerrar un trato | einen Deal abschließen | to close a deal
el socio | der Partner | partner
la firma | die Unterzeichnung | signing
el éxito | der Erfolg | success
la colaboración | die Zusammenarbeit | collaboration
a largo plazo | langfristig | long-term`, `Cerramos el trato hoy | Wir schließen den Deal heute ab | We close the deal today
Esperamos una colaboración a largo plazo | Wir hoffen auf eine langfristige Zusammenarbeit | We hope for a long-term collaboration`),
    ],
  },
  {
    key: 'culture', stage: 3, level: 'advanced', title: 'Vivir en el extranjero', subtitle: 'Costumbres, integrarse, trámites y nostalgia',
    lessons: [
      L('Costumbres', '🌍', `la costumbre | der Brauch | custom
la cultura | die Kultur | culture
extranjero | ausländisch | foreign
la diferencia | der Unterschied | difference
saludar | begrüßen | to greet
educado | höflich | polite`, `En Alemania la gente es puntual | In Deutschland sind die Leute pünktlich | In Germany people are punctual
Hay muchas diferencias culturales | Es gibt viele kulturelle Unterschiede | There are many cultural differences`),
      L('Integrarse', '🧩', `integrarse | sich integrieren | to integrate
el idioma | die Sprache | language
acostumbrarse | sich gewöhnen | to get used to
el curso | der Kurs | course
la comunidad | die Gemeinschaft | community
conocer gente | Leute kennenlernen | to meet people`, `Me acostumbro a la comida | Ich gewöhne mich an das Essen | I am getting used to the food
Quiero conocer gente nueva | Ich will neue Leute kennenlernen | I want to meet new people`),
      L('Trámites', '🗂️', `el trámite | die Formalität | formality
el permiso de residencia | die Aufenthaltserlaubnis | residence permit
el ayuntamiento | das Rathaus | town hall
registrarse | sich anmelden | to register
el formulario | das Formular | form
la cita previa | der Termin | appointment`, `Tengo que registrarme en el ayuntamiento | Ich muss mich im Rathaus anmelden | I have to register at the town hall
Rellena este formulario | Füll dieses Formular aus | Fill in this form`),
      L('Nostalgia', '🏡', `echar de menos | vermissen | to miss
la nostalgia | das Heimweh | homesickness
el hogar | das Zuhause | home
volver | zurückkehren | to return
la patria | die Heimat | homeland
recordar | sich erinnern | to remember`, `Echo de menos a mi familia | Ich vermisse meine Familie | I miss my family
A veces tengo nostalgia | Manchmal habe ich Heimweh | Sometimes I feel homesick`),
    ],
  },
  {
    key: 'mastery', stage: 3, level: 'advanced', title: 'Maestría', subtitle: 'Conectores, matices y conversación de nivel experto',
    lessons: [
      L('Conectores', '🔗', `además | außerdem | moreover
aunque | obwohl | although
mientras | während | while
en cambio | stattdessen | instead
a pesar de | trotz | despite
por eso | darum | that is why`, `Aunque llueve salimos | Obwohl es regnet, gehen wir raus | Although it is raining we go out
Por eso estudio cada día | Darum lerne ich jeden Tag | That is why I study every day`),
      L('Matices', '🎨', `quizás | vielleicht | perhaps
probablemente | wahrscheinlich | probably
sin duda | zweifellos | undoubtedly
apenas | kaum | hardly
casi | fast | almost
bastante | ziemlich | quite`, `Probablemente llegue tarde | Ich komme wahrscheinlich spät | I will probably be late
Casi lo consigo | Ich habe es fast geschafft | I almost made it`),
      L('Argumentar', '🗣️', `en primer lugar | erstens | firstly
en conclusión | zusammenfassend | in conclusion
por ejemplo | zum Beispiel | for example
es decir | das heißt | that is to say
en realidad | eigentlich | actually
de hecho | tatsächlich | in fact`, `En conclusión el plan funciona | Zusammenfassend funktioniert der Plan | In conclusion the plan works
De hecho tienes razón | Tatsächlich hast du recht | In fact you are right`),
      L('Gran final', '🏆', `dominar | beherrschen | to master
con fluidez | fließend | fluently
el acento | der Akzent | accent
el vocabulario | der Wortschatz | vocabulary
la gramática | die Grammatik | grammar
el orgullo | der Stolz | pride`, `Hablo el idioma con fluidez | Ich spreche die Sprache fließend | I speak the language fluently
Mi vocabulario es enorme | Mein Wortschatz ist riesig | My vocabulary is huge`),
    ],
  },
]
