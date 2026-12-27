// ── Más unidades de Alemán e Inglés: Etapa 2 (Avanzado) ──
import type { VocabUnit } from './stagesData'

const L = (title: string, emoji: string, words: string, sentences: string) => ({ title, emoji, words, sentences })

export const STAGE2_MORE: VocabUnit[] = [
  {
    key: 'airport', stage: 2, level: 'intermediate', title: 'En el aeropuerto', subtitle: 'Facturar, embarcar, retrasos y aduana',
    lessons: [
      L('Facturar', '🧳', `el aeropuerto | der Flughafen | airport
la maleta | der Koffer | suitcase
el pasaporte | der Reisepass | passport
facturar | einchecken | to check in
el equipaje | das Gepäck | luggage
la tarjeta de embarque | die Bordkarte | boarding pass`, `Mi maleta es muy pesada | Mein Koffer ist sehr schwer | My suitcase is very heavy
Aquí está mi pasaporte | Hier ist mein Reisepass | Here is my passport`),
      L('Embarcar', '✈️', `la puerta | das Gate | gate
el vuelo | der Flug | flight
despegar | abfliegen | to take off
aterrizar | landen | to land
el asiento | der Sitzplatz | seat
la ventanilla | das Fenster | window`, `El vuelo sale a las diez | Der Flug geht um zehn Uhr | The flight leaves at ten
Quiero un asiento de ventanilla | Ich möchte einen Fensterplatz | I want a window seat`),
      L('Retrasos', '⏳', `el retraso | die Verspätung | delay
cancelado | gestrichen | cancelled
esperar | warten | to wait
la conexión | der Anschluss | connection
perder | verpassen | to miss
el horario | der Fahrplan | timetable`, `El vuelo tiene retraso | Der Flug hat Verspätung | The flight is delayed
He perdido mi conexión | Ich habe meinen Anschluss verpasst | I missed my connection`),
      L('Aduana', '🛂', `la aduana | der Zoll | customs
declarar | verzollen | to declare
el control | die Kontrolle | check
el extranjero | das Ausland | abroad
el visado | das Visum | visa
la llegada | die Ankunft | arrival`, `No tengo nada que declarar | Ich habe nichts zu verzollen | I have nothing to declare
¿Necesito un visado? | Brauche ich ein Visum? | Do I need a visa?`),
    ],
  },
  {
    key: 'hotel', stage: 2, level: 'intermediate', title: 'En el hotel', subtitle: 'Reservar, la habitación, quejas y servicios',
    lessons: [
      L('Reservar', '🏨', `el hotel | das Hotel | hotel
reservar | buchen | to book
la habitación | das Zimmer | room
la noche | die Nacht | night
libre | frei | available
la recepción | die Rezeption | reception`, `Quiero reservar una habitación | Ich möchte ein Zimmer buchen | I want to book a room
¿Hay habitaciones libres? | Gibt es freie Zimmer? | Are there rooms available?`),
      L('La habitación', '🛏️', `la llave | der Schlüssel | key
la ducha | die Dusche | shower
la toalla | das Handtuch | towel
la almohada | das Kissen | pillow
el ascensor | der Aufzug | lift
la vista | die Aussicht | view`, `La habitación tiene buena vista | Das Zimmer hat eine schöne Aussicht | The room has a nice view
¿Dónde está el ascensor? | Wo ist der Aufzug? | Where is the lift?`),
      L('Quejas', '😠', `el problema | das Problem | problem
roto | kaputt | broken
sucio | schmutzig | dirty
ruidoso | laut | noisy
quejarse | sich beschweren | to complain
cambiar | wechseln | to change`, `La ducha está rota | Die Dusche ist kaputt | The shower is broken
La habitación es muy ruidosa | Das Zimmer ist sehr laut | The room is very noisy`),
      L('Servicios', '🛎️', `el desayuno | das Frühstück | breakfast
incluido | inklusive | included
la piscina | das Schwimmbad | pool
el wifi | das WLAN | wifi
la salida | der Check-out | check-out
la propina | das Trinkgeld | tip`, `¿El desayuno está incluido? | Ist das Frühstück inklusive? | Is breakfast included?
¿Cuál es la contraseña del wifi? | Wie ist das WLAN-Passwort? | What is the wifi password?`),
    ],
  },
  {
    key: 'money', stage: 2, level: 'intermediate', title: 'Dinero y banco', subtitle: 'Pagar, ahorrar, el banco y los precios',
    lessons: [
      L('Dinero', '💶', `el dinero | das Geld | money
la moneda | die Münze | coin
el billete | der Geldschein | banknote
el cambio | das Wechselgeld | change
en efectivo | bar | in cash
la tarjeta | die Karte | card`, `¿Puedo pagar con tarjeta? | Kann ich mit Karte zahlen? | Can I pay by card?
Pago en efectivo | Ich zahle bar | I pay in cash`),
      L('El banco', '🏦', `la cuenta | das Konto | account
el cajero | der Geldautomat | cash machine
sacar dinero | Geld abheben | to withdraw money
la transferencia | die Überweisung | transfer
el préstamo | der Kredit | loan
el interés | die Zinsen | interest`, `Quiero abrir una cuenta | Ich möchte ein Konto eröffnen | I want to open an account
¿Dónde hay un cajero? | Wo ist ein Geldautomat? | Where is a cash machine?`),
      L('Ahorrar', '🐷', `ahorrar | sparen | to save
gastar | ausgeben | to spend
el sueldo | das Gehalt | salary
la deuda | die Schulden | debt
el presupuesto | das Budget | budget
prestar | leihen | to lend`, `Ahorro un poco cada mes | Ich spare jeden Monat etwas | I save a little every month
Gasto demasiado dinero | Ich gebe zu viel Geld aus | I spend too much money`),
      L('Precios', '🏷️', `el precio | der Preis | price
la oferta | das Angebot | offer
el descuento | der Rabatt | discount
gratis | kostenlos | free
la factura | die Rechnung | bill
el recibo | die Quittung | receipt`, `Hay un descuento del diez por ciento | Es gibt zehn Prozent Rabatt | There is a ten percent discount
La entrada es gratis | Der Eintritt ist kostenlos | Entry is free`),
    ],
  },
  {
    key: 'emergency', stage: 2, level: 'intermediate', title: 'Emergencias', subtitle: 'Pedir ayuda, la policía, accidentes y objetos perdidos',
    lessons: [
      L('¡Ayuda!', '🆘', `¡Ayuda! | Hilfe! | Help!
la emergencia | der Notfall | emergency
peligroso | gefährlich | dangerous
el fuego | das Feuer | fire
los bomberos | die Feuerwehr | fire brigade
la ambulancia | der Krankenwagen | ambulance`, `¡Llame a una ambulancia! | Rufen Sie einen Krankenwagen! | Call an ambulance!
Es una emergencia | Das ist ein Notfall | It is an emergency`),
      L('La policía', '👮', `la policía | die Polizei | police
el ladrón | der Dieb | thief
robar | stehlen | to steal
la denuncia | die Anzeige | report
el testigo | der Zeuge | witness
la comisaría | die Polizeiwache | police station`, `Me han robado la cartera | Mir wurde die Geldbörse gestohlen | My wallet was stolen
Quiero hacer una denuncia | Ich möchte Anzeige erstatten | I want to report a crime`),
      L('Accidentes', '🚑', `el accidente | der Unfall | accident
herido | verletzt | injured
caerse | hinfallen | to fall
la sangre | das Blut | blood
el hospital | das Krankenhaus | hospital
urgente | dringend | urgent`, `Ha habido un accidente | Es gab einen Unfall | There was an accident
Estoy herido | Ich bin verletzt | I am injured`),
      L('Objetos perdidos', '🔎', `perder | verlieren | to lose
encontrar | finden | to find
la cartera | die Geldbörse | wallet
las llaves | die Schlüssel | keys
olvidar | vergessen | to forget
buscar | suchen | to look for`, `He perdido mis llaves | Ich habe meine Schlüssel verloren | I have lost my keys
Busco mi cartera | Ich suche meine Geldbörse | I am looking for my wallet`),
    ],
  },
  {
    key: 'flat', stage: 2, level: 'intermediate', title: 'Buscar piso', subtitle: 'Alquilar, mudarse, el barrio y los vecinos',
    lessons: [
      L('Alquilar', '🔑', `el piso | die Wohnung | flat
alquilar | mieten | to rent
el alquiler | die Miete | rent
el dueño | der Vermieter | landlord
amueblado | möbliert | furnished
el contrato | der Vertrag | contract`, `Busco un piso | Ich suche eine Wohnung | I am looking for a flat
El alquiler es muy caro | Die Miete ist sehr teuer | The rent is very expensive`),
      L('Mudarse', '📦', `mudarse | umziehen | to move
la caja | die Kiste | box
la mudanza | der Umzug | move
llevar | tragen | to carry
pesado | schwer | heavy
vacío | leer | empty`, `Me mudo la semana que viene | Ich ziehe nächste Woche um | I move next week
La caja es pesada | Die Kiste ist schwer | The box is heavy`),
      L('El barrio', '🏘️', `el barrio | das Viertel | neighbourhood
tranquilo | ruhig | quiet
céntrico | zentral | central
el supermercado | der Supermarkt | supermarket
la parada | die Haltestelle | stop
las afueras | der Stadtrand | outskirts`, `El barrio es muy tranquilo | Das Viertel ist sehr ruhig | The neighbourhood is very quiet
La parada está cerca | Die Haltestelle ist in der Nähe | The stop is nearby`),
      L('La casa por dentro', '🛋️', `la calefacción | die Heizung | heating
el balcón | der Balkon | balcony
el suelo | der Boden | floor
la pared | die Wand | wall
el techo | die Decke | ceiling
la escalera | die Treppe | stairs`, `El piso tiene balcón | Die Wohnung hat einen Balkon | The flat has a balcony
La calefacción no funciona | Die Heizung funktioniert nicht | The heating does not work`),
    ],
  },
  {
    key: 'media', stage: 2, level: 'advanced', title: 'Noticias y medios', subtitle: 'Periódicos, televisión, internet y redes',
    lessons: [
      L('Las noticias', '📰', `las noticias | die Nachrichten | news
el periódico | die Zeitung | newspaper
el artículo | der Artikel | article
el titular | die Schlagzeile | headline
el periodista | der Journalist | journalist
informar | berichten | to report`, `Leo el periódico cada día | Ich lese jeden Tag die Zeitung | I read the newspaper every day
El periodista informa sobre el accidente | Der Journalist berichtet über den Unfall | The journalist reports on the accident`),
      L('Televisión', '📺', `la televisión | das Fernsehen | television
el programa | die Sendung | programme
la serie | die Serie | series
el canal | der Sender | channel
en directo | live | live
el anuncio | die Werbung | advert`, `Veo una serie nueva | Ich schaue eine neue Serie | I watch a new series
El partido es en directo | Das Spiel ist live | The match is live`),
      L('Internet', '🌐', `internet | das Internet | internet
la página web | die Webseite | website
buscar | suchen | to search
descargar | herunterladen | to download
el enlace | der Link | link
en línea | online | online`, `Busco la información en internet | Ich suche die Information im Internet | I search for the information online
Haz clic en el enlace | Klick auf den Link | Click on the link`),
      L('Redes sociales', '📲', `las redes sociales | die sozialen Medien | social media
publicar | posten | to post
el seguidor | der Follower | follower
compartir | teilen | to share
el comentario | der Kommentar | comment
la noticia falsa | die Falschmeldung | fake news`, `Comparto la foto con mis amigos | Ich teile das Foto mit meinen Freunden | I share the photo with my friends
Cuidado con las noticias falsas | Vorsicht vor Falschmeldungen | Beware of fake news`),
    ],
  },
  {
    key: 'environment', stage: 2, level: 'advanced', title: 'Medio ambiente', subtitle: 'Clima, reciclaje, energía y naturaleza',
    lessons: [
      L('El planeta', '🌍', `el medio ambiente | die Umwelt | environment
el planeta | der Planet | planet
el cambio climático | der Klimawandel | climate change
la contaminación | die Verschmutzung | pollution
proteger | schützen | to protect
el futuro | die Zukunft | future`, `Tenemos que proteger el planeta | Wir müssen den Planeten schützen | We must protect the planet
El cambio climático es un problema | Der Klimawandel ist ein Problem | Climate change is a problem`),
      L('Reciclar', '♻️', `reciclar | recyceln | to recycle
el plástico | das Plastik | plastic
el vidrio | das Glas | glass
el papel | das Papier | paper
los residuos | der Abfall | waste
reutilizar | wiederverwenden | to reuse`, `Reciclo el papel y el vidrio | Ich recycle Papier und Glas | I recycle paper and glass
Hay demasiado plástico | Es gibt zu viel Plastik | There is too much plastic`),
      L('Energía', '⚡', `la energía | die Energie | energy
solar | Solar- | solar
la electricidad | der Strom | electricity
ahorrar energía | Energie sparen | to save energy
el carbón | die Kohle | coal
renovable | erneuerbar | renewable`, `La energía solar es renovable | Solarenergie ist erneuerbar | Solar energy is renewable
Apaga la luz para ahorrar energía | Mach das Licht aus, um Energie zu sparen | Turn off the light to save energy`),
      L('Naturaleza en peligro', '🐼', `la especie | die Art | species
en peligro | bedroht | endangered
el bosque | der Wald | forest
la selva | der Regenwald | rainforest
el océano | der Ozean | ocean
la sequía | die Dürre | drought`, `Muchas especies están en peligro | Viele Arten sind bedroht | Many species are endangered
El océano está contaminado | Der Ozean ist verschmutzt | The ocean is polluted`),
    ],
  },
  {
    key: 'relationships', stage: 2, level: 'advanced', title: 'Relaciones', subtitle: 'Amor, amistad, discutir y reconciliarse',
    lessons: [
      L('El amor', '❤️', `enamorarse | sich verlieben | to fall in love
la pareja | der Partner | partner
casarse | heiraten | to marry
la boda | die Hochzeit | wedding
el novio | der Freund | boyfriend
besar | küssen | to kiss`, `Se casan en verano | Sie heiraten im Sommer | They marry in summer
Me he enamorado | Ich habe mich verliebt | I have fallen in love`),
      L('La amistad', '🤗', `la amistad | die Freundschaft | friendship
confiar | vertrauen | to trust
el secreto | das Geheimnis | secret
ayudar | helfen | to help
leal | treu | loyal
apoyar | unterstützen | to support`, `Confío en mi mejor amigo | Ich vertraue meinem besten Freund | I trust my best friend
Siempre te apoyo | Ich unterstütze dich immer | I always support you`),
      L('Discutir', '😤', `discutir | streiten | to argue
enfadado | wütend | angry
la culpa | die Schuld | fault
gritar | schreien | to shout
celoso | eifersüchtig | jealous
el malentendido | das Missverständnis | misunderstanding`, `No es mi culpa | Das ist nicht meine Schuld | It is not my fault
Fue un malentendido | Es war ein Missverständnis | It was a misunderstanding`),
      L('Reconciliarse', '🕊️', `perdonar | verzeihen | to forgive
pedir perdón | sich entschuldigen | to apologise
hacer las paces | sich versöhnen | to make up
la paciencia | die Geduld | patience
entender | verstehen | to understand
el respeto | der Respekt | respect`, `Te pido perdón | Ich entschuldige mich bei dir | I apologise to you
Ahora te entiendo mejor | Jetzt verstehe ich dich besser | Now I understand you better`),
    ],
  },
  {
    key: 'fashion', stage: 2, level: 'advanced', title: 'Moda y estilo', subtitle: 'Ropa, tallas, telas y estilo personal',
    lessons: [
      L('Ropa', '👗', `la falda | der Rock | skirt
la chaqueta | die Jacke | jacket
el traje | der Anzug | suit
la corbata | die Krawatte | tie
el cinturón | der Gürtel | belt
las botas | die Stiefel | boots`, `Me pongo una chaqueta | Ich ziehe eine Jacke an | I put on a jacket
Él lleva traje y corbata | Er trägt Anzug und Krawatte | He wears a suit and tie`),
      L('Tallas', '📐', `la talla | die Größe | size
probarse | anprobieren | to try on
el probador | die Umkleide | fitting room
estrecho | eng | tight
ancho | weit | loose
quedar bien | gut passen | to fit well`, `¿Puedo probármelo? | Kann ich das anprobieren? | Can I try it on?
Los pantalones me quedan estrechos | Die Hose ist mir zu eng | The trousers are too tight`),
      L('Telas', '🧶', `el algodón | die Baumwolle | cotton
la lana | die Wolle | wool
el cuero | das Leder | leather
la seda | die Seide | silk
a rayas | gestreift | striped
de cuadros | kariert | checked`, `El jersey es de lana | Der Pullover ist aus Wolle | The jumper is made of wool
Me gusta la camisa a rayas | Ich mag das gestreifte Hemd | I like the striped shirt`),
      L('Estilo', '🕶️', `de moda | modern | fashionable
elegante | elegant | elegant
cómodo | bequem | comfortable
anticuado | altmodisch | old-fashioned
el estilo | der Stil | style
la marca | die Marke | brand`, `Este vestido es muy elegante | Dieses Kleid ist sehr elegant | This dress is very elegant
Prefiero ropa cómoda | Ich mag bequeme Kleidung lieber | I prefer comfortable clothes`),
    ],
  },
]
