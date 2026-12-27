// ── Alemán e Inglés: Etapa 3 (Experto), parte 1 ──
import type { VocabUnit } from './stagesData'

const L = (title: string, emoji: string, words: string, sentences: string) => ({ title, emoji, words, sentences })

export const STAGE3_A: VocabUnit[] = [
  {
    key: 'politics', stage: 3, level: 'advanced', title: 'Política', subtitle: 'Gobierno, elecciones, leyes y debate',
    lessons: [
      L('El gobierno', '🏛️', `el gobierno | die Regierung | government
el presidente | der Präsident | president
el ministro | der Minister | minister
el parlamento | das Parlament | parliament
el partido | die Partei | party
el país | das Land | country`, `El gobierno anuncia nuevas medidas | Die Regierung kündigt neue Maßnahmen an | The government announces new measures
El parlamento vota hoy | Das Parlament stimmt heute ab | Parliament votes today`),
      L('Elecciones', '🗳️', `las elecciones | die Wahl | election
votar | wählen | to vote
el candidato | der Kandidat | candidate
la campaña | der Wahlkampf | campaign
el resultado | das Ergebnis | result
la mayoría | die Mehrheit | majority`, `Mañana votamos | Morgen wählen wir | Tomorrow we vote
El candidato gana la mayoría | Der Kandidat gewinnt die Mehrheit | The candidate wins the majority`),
      L('Leyes', '⚖️', `la ley | das Gesetz | law
el derecho | das Recht | right
la libertad | die Freiheit | freedom
la democracia | die Demokratie | democracy
aprobar | verabschieden | to pass
prohibir | verbieten | to ban`, `La libertad es un derecho | Freiheit ist ein Recht | Freedom is a right
Aprueban una nueva ley | Sie verabschieden ein neues Gesetz | They pass a new law`),
      L('Debatir', '🎙️', `el debate | die Debatte | debate
el argumento | das Argument | argument
estar de acuerdo | zustimmen | to agree
criticar | kritisieren | to criticise
la propuesta | der Vorschlag | proposal
convencer | überzeugen | to convince`, `Tu argumento me convence | Dein Argument überzeugt mich | Your argument convinces me
No estoy de acuerdo | Ich stimme nicht zu | I do not agree`),
    ],
  },
  {
    key: 'economy', stage: 3, level: 'advanced', title: 'Economía', subtitle: 'Mercado, empresas, crisis y comercio',
    lessons: [
      L('El mercado', '📈', `la economía | die Wirtschaft | economy
el mercado | der Markt | market
la oferta | das Angebot | supply
la demanda | die Nachfrage | demand
crecer | wachsen | to grow
el crecimiento | das Wachstum | growth`, `La economía crece despacio | Die Wirtschaft wächst langsam | The economy grows slowly
La demanda es alta | Die Nachfrage ist hoch | Demand is high`),
      L('Empresas', '🏢', `la empresa | das Unternehmen | company
el beneficio | der Gewinn | profit
la pérdida | der Verlust | loss
invertir | investieren | to invest
el cliente | der Kunde | customer
la competencia | die Konkurrenz | competition`, `La empresa tiene beneficios | Das Unternehmen macht Gewinn | The company makes a profit
Invertimos en tecnología | Wir investieren in Technologie | We invest in technology`),
      L('La crisis', '📉', `la crisis | die Krise | crisis
el paro | die Arbeitslosigkeit | unemployment
la inflación | die Inflation | inflation
subir | steigen | to rise
bajar | sinken | to fall
los impuestos | die Steuern | taxes`, `Los precios suben cada mes | Die Preise steigen jeden Monat | Prices rise every month
El paro baja | Die Arbeitslosigkeit sinkt | Unemployment falls`),
      L('Comercio', '🚢', `el comercio | der Handel | trade
exportar | exportieren | to export
importar | importieren | to import
el producto | das Produkt | product
la fábrica | die Fabrik | factory
el acuerdo | das Abkommen | agreement`, `Alemania exporta muchos coches | Deutschland exportiert viele Autos | Germany exports many cars
Firmamos un acuerdo comercial | Wir unterzeichnen ein Handelsabkommen | We sign a trade agreement`),
    ],
  },
  {
    key: 'science', stage: 3, level: 'advanced', title: 'Ciencia', subtitle: 'Investigar, experimentos, química y descubrimientos',
    lessons: [
      L('Investigar', '🔬', `la ciencia | die Wissenschaft | science
investigar | forschen | to research
el científico | der Wissenschaftler | scientist
el laboratorio | das Labor | laboratory
la teoría | die Theorie | theory
demostrar | beweisen | to prove`, `La científica trabaja en el laboratorio | Die Wissenschaftlerin arbeitet im Labor | The scientist works in the laboratory
No podemos demostrar la teoría | Wir können die Theorie nicht beweisen | We cannot prove the theory`),
      L('Experimentos', '🧪', `el experimento | das Experiment | experiment
el resultado | das Ergebnis | result
medir | messen | to measure
la prueba | der Test | test
observar | beobachten | to observe
el dato | die Angabe | data`, `Medimos la temperatura | Wir messen die Temperatur | We measure the temperature
El experimento funciona | Das Experiment funktioniert | The experiment works`),
      L('Química y física', '⚗️', `el átomo | das Atom | atom
la materia | die Materie | matter
el oxígeno | der Sauerstoff | oxygen
la fuerza | die Kraft | force
la velocidad | die Geschwindigkeit | speed
la luz | das Licht | light`, `La luz es muy rápida | Das Licht ist sehr schnell | Light is very fast
Necesitamos oxígeno | Wir brauchen Sauerstoff | We need oxygen`),
      L('Descubrimientos', '💡', `descubrir | entdecken | to discover
inventar | erfinden | to invent
el invento | die Erfindung | invention
el avance | der Fortschritt | progress
la vacuna | der Impfstoff | vaccine
el premio Nobel | der Nobelpreis | Nobel Prize`, `Ella descubrió una nueva vacuna | Sie hat einen neuen Impfstoff entdeckt | She discovered a new vaccine
La rueda es un gran invento | Das Rad ist eine große Erfindung | The wheel is a great invention`),
    ],
  },
  {
    key: 'history', stage: 3, level: 'advanced', title: 'Historia', subtitle: 'Épocas, guerras, reyes y monumentos',
    lessons: [
      L('Épocas', '🏺', `la historia | die Geschichte | history
el siglo | das Jahrhundert | century
la Edad Media | das Mittelalter | Middle Ages
antiguo | antik | ancient
la época | die Epoche | era
el pasado | die Vergangenheit | past`, `El castillo es de la Edad Media | Die Burg stammt aus dem Mittelalter | The castle is from the Middle Ages
Estudio el siglo veinte | Ich studiere das zwanzigste Jahrhundert | I study the twentieth century`),
      L('Guerra y paz', '🕊️', `la guerra | der Krieg | war
la paz | der Frieden | peace
el soldado | der Soldat | soldier
la batalla | die Schlacht | battle
el ejército | die Armee | army
la victoria | der Sieg | victory`, `La guerra terminó en 1945 | Der Krieg endete 1945 | The war ended in 1945
Queremos vivir en paz | Wir wollen in Frieden leben | We want to live in peace`),
      L('Reyes y reinos', '👑', `el rey | der König | king
la reina | die Königin | queen
el reino | das Königreich | kingdom
el imperio | das Reich | empire
la corona | die Krone | crown
gobernar | regieren | to rule`, `La reina gobernó muchos años | Die Königin regierte viele Jahre | The queen ruled for many years
El rey lleva una corona | Der König trägt eine Krone | The king wears a crown`),
      L('Monumentos', '🏰', `el monumento | das Denkmal | monument
el castillo | die Burg | castle
la ruina | die Ruine | ruin
el muro | die Mauer | wall
construir | bauen | to build
famoso | berühmt | famous`, `El muro de Berlín cayó en 1989 | Die Berliner Mauer fiel 1989 | The Berlin Wall fell in 1989
Es un monumento famoso | Das ist ein berühmtes Denkmal | It is a famous monument`),
    ],
  },
  {
    key: 'literature', stage: 3, level: 'advanced', title: 'Arte y literatura', subtitle: 'Libros, poesía, pintura y museos',
    lessons: [
      L('Libros', '📚', `la novela | der Roman | novel
el autor | der Autor | author
el capítulo | das Kapitel | chapter
el personaje | die Figur | character
la trama | die Handlung | plot
el final | das Ende | ending`, `Leo una novela muy larga | Ich lese einen sehr langen Roman | I am reading a very long novel
El final es sorprendente | Das Ende ist überraschend | The ending is surprising`),
      L('Poesía', '🖋️', `el poema | das Gedicht | poem
el poeta | der Dichter | poet
el verso | der Vers | verse
la rima | der Reim | rhyme
la metáfora | die Metapher | metaphor
el lenguaje | die Sprache | language`, `El poeta escribe sobre el amor | Der Dichter schreibt über die Liebe | The poet writes about love
Este poema no rima | Dieses Gedicht reimt sich nicht | This poem does not rhyme`),
      L('Pintura', '🖼️', `el cuadro | das Gemälde | painting
el pintor | der Maler | painter
pintar | malen | to paint
el retrato | das Porträt | portrait
el paisaje | die Landschaft | landscape
la obra maestra | das Meisterwerk | masterpiece`, `El pintor pinta un paisaje | Der Maler malt eine Landschaft | The painter paints a landscape
Es una obra maestra | Das ist ein Meisterwerk | It is a masterpiece`),
      L('El museo', '🏛️', `la exposición | die Ausstellung | exhibition
la escultura | die Skulptur | sculpture
la galería | die Galerie | gallery
el visitante | der Besucher | visitor
la entrada | der Eintritt | admission
la guía | die Führung | guided tour`, `Visitamos una exposición nueva | Wir besuchen eine neue Ausstellung | We visit a new exhibition
La visita guiada empieza a las tres | Die Führung beginnt um drei | The guided tour starts at three`),
    ],
  },
  {
    key: 'cinema', stage: 3, level: 'advanced', title: 'Cine y teatro', subtitle: 'Películas, actores, el escenario y las críticas',
    lessons: [
      L('Películas', '🎬', `la película | der Film | film
el cine | das Kino | cinema
el director | der Regisseur | director
la escena | die Szene | scene
los subtítulos | die Untertitel | subtitles
el estreno | die Premiere | premiere`, `Vemos la película con subtítulos | Wir sehen den Film mit Untertiteln | We watch the film with subtitles
El estreno es el viernes | Die Premiere ist am Freitag | The premiere is on Friday`),
      L('Actores', '🎭', `el actor | der Schauspieler | actor
el papel | die Rolle | role
interpretar | spielen | to play
el público | das Publikum | audience
aplaudir | klatschen | to clap
la estrella | der Star | star`, `El actor interpreta a un rey | Der Schauspieler spielt einen König | The actor plays a king
El público aplaude | Das Publikum klatscht | The audience claps`),
      L('El teatro', '🎟️', `el teatro | das Theater | theatre
el escenario | die Bühne | stage
la obra | das Stück | play
el telón | der Vorhang | curtain
el ensayo | die Probe | rehearsal
la butaca | der Sitzplatz | seat`, `La obra dura dos horas | Das Stück dauert zwei Stunden | The play lasts two hours
El telón se abre | Der Vorhang geht auf | The curtain opens`),
      L('Críticas', '⭐', `la crítica | die Kritik | review
recomendar | empfehlen | to recommend
aburrido | langweilig | boring
emocionante | spannend | exciting
el género | das Genre | genre
la comedia | die Komödie | comedy`, `Te recomiendo esta película | Ich empfehle dir diesen Film | I recommend this film to you
La película es muy emocionante | Der Film ist sehr spannend | The film is very exciting`),
    ],
  },
  {
    key: 'meetings', stage: 3, level: 'advanced', title: 'Reuniones de trabajo', subtitle: 'Reuniones, presentaciones, proyectos y plazos',
    lessons: [
      L('La reunión', '🗓️', `la reunión | die Besprechung | meeting
el orden del día | die Tagesordnung | agenda
el jefe | der Chef | boss
el compañero | der Kollege | colleague
el acta | das Protokoll | minutes
participar | teilnehmen | to take part`, `La reunión empieza a las nueve | Die Besprechung beginnt um neun | The meeting starts at nine
Mi compañero toma el acta | Mein Kollege schreibt das Protokoll | My colleague takes the minutes`),
      L('Presentaciones', '📊', `la presentación | die Präsentation | presentation
el gráfico | die Grafik | chart
explicar | erklären | to explain
la pregunta | die Frage | question
resumir | zusammenfassen | to summarise
la diapositiva | die Folie | slide`, `Voy a explicar el gráfico | Ich erkläre die Grafik | I will explain the chart
¿Hay alguna pregunta? | Gibt es Fragen? | Are there any questions?`),
      L('Proyectos', '🧩', `el proyecto | das Projekt | project
el objetivo | das Ziel | goal
la tarea | die Aufgabe | task
el equipo | das Team | team
la responsabilidad | die Verantwortung | responsibility
organizar | organisieren | to organise`, `Nuestro objetivo es claro | Unser Ziel ist klar | Our goal is clear
Organizo el proyecto | Ich organisiere das Projekt | I organise the project`),
      L('Plazos', '⏱️', `el plazo | die Frist | deadline
terminar | fertigstellen | to finish
retrasar | verschieben | to postpone
el informe | der Bericht | report
la prioridad | die Priorität | priority
a tiempo | rechtzeitig | on time`, `Terminamos el informe a tiempo | Wir stellen den Bericht rechtzeitig fertig | We finish the report on time
El plazo es el lunes | Die Frist ist am Montag | The deadline is on Monday`),
    ],
  },
  {
    key: 'interview', stage: 3, level: 'advanced', title: 'Entrevista de trabajo', subtitle: 'El currículum, preguntas, puntos fuertes y el contrato',
    lessons: [
      L('El currículum', '📄', `el currículum | der Lebenslauf | CV
la solicitud | die Bewerbung | application
solicitar | sich bewerben | to apply
la experiencia | die Erfahrung | experience
el puesto | die Stelle | position
la formación | die Ausbildung | training`, `Envío mi currículum | Ich schicke meinen Lebenslauf | I send my CV
Solicito el puesto de diseñador | Ich bewerbe mich als Designer | I apply for the designer position`),
      L('Preguntas', '❓', `la entrevista | das Vorstellungsgespräch | interview
presentarse | sich vorstellen | to introduce oneself
el motivo | der Grund | reason
el reto | die Herausforderung | challenge
el horario | die Arbeitszeit | working hours
la empresa | die Firma | company`, `¿Por qué quiere trabajar aquí? | Warum möchten Sie hier arbeiten? | Why do you want to work here?
Me gustan los retos | Ich mag Herausforderungen | I like challenges`),
      L('Puntos fuertes', '💪', `el punto fuerte | die Stärke | strength
el punto débil | die Schwäche | weakness
responsable | zuverlässig | reliable
creativo | kreativ | creative
trabajar en equipo | im Team arbeiten | to work in a team
motivado | motiviert | motivated`, `Soy creativo y responsable | Ich bin kreativ und zuverlässig | I am creative and reliable
Me gusta trabajar en equipo | Ich arbeite gern im Team | I like working in a team`),
      L('El contrato', '✍️', `el contrato | der Arbeitsvertrag | employment contract
el sueldo | das Gehalt | salary
las vacaciones | der Urlaub | holiday
firmar | unterschreiben | to sign
indefinido | unbefristet | permanent
contratar | einstellen | to hire`, `Firmo el contrato hoy | Ich unterschreibe heute den Vertrag | I sign the contract today
Te contratamos | Wir stellen dich ein | We hire you`),
    ],
  },
  {
    key: 'medicine', stage: 3, level: 'advanced', title: 'Medicina', subtitle: 'Síntomas, tratamientos, el hospital y la salud mental',
    lessons: [
      L('Síntomas', '🤒', `el síntoma | das Symptom | symptom
la fiebre | das Fieber | fever
la tos | der Husten | cough
mareado | schwindelig | dizzy
el dolor | der Schmerz | pain
la alergia | die Allergie | allergy`, `Tengo fiebre y tos | Ich habe Fieber und Husten | I have a fever and a cough
Estoy un poco mareado | Mir ist ein bisschen schwindelig | I feel a bit dizzy`),
      L('Tratamientos', '💊', `el tratamiento | die Behandlung | treatment
la receta | das Rezept | prescription
el medicamento | das Medikament | medicine
la pastilla | die Tablette | pill
la inyección | die Spritze | injection
curarse | heilen | to heal`, `Tome una pastilla al día | Nehmen Sie eine Tablette pro Tag | Take one pill a day
La herida se cura bien | Die Wunde heilt gut | The wound heals well`),
      L('El hospital', '🏥', `la operación | die Operation | operation
el cirujano | der Chirurg | surgeon
la enfermera | die Krankenschwester | nurse
la urgencia | die Notaufnahme | emergency room
el paciente | der Patient | patient
la radiografía | das Röntgenbild | X-ray`, `El paciente está en la urgencia | Der Patient ist in der Notaufnahme | The patient is in the emergency room
Necesitamos una radiografía | Wir brauchen ein Röntgenbild | We need an X-ray`),
      L('Salud mental', '🧠', `el estrés | der Stress | stress
la ansiedad | die Angst | anxiety
relajarse | sich entspannen | to relax
el descanso | die Erholung | rest
la terapia | die Therapie | therapy
el bienestar | das Wohlbefinden | wellbeing`, `Tengo mucho estrés | Ich habe viel Stress | I have a lot of stress
Necesito relajarme | Ich muss mich entspannen | I need to relax`),
    ],
  },
  {
    key: 'psychology', stage: 3, level: 'advanced', title: 'Mente y emociones', subtitle: 'Carácter, emociones, hábitos y metas',
    lessons: [
      L('Carácter', '🧑', `el carácter | der Charakter | character
la personalidad | die Persönlichkeit | personality
optimista | optimistisch | optimistic
pesimista | pessimistisch | pessimistic
paciente | geduldig | patient
egoísta | egoistisch | selfish`, `Ella es muy optimista | Sie ist sehr optimistisch | She is very optimistic
Tienes que ser paciente | Du musst geduldig sein | You have to be patient`),
      L('Emociones', '😮', `la emoción | das Gefühl | emotion
el orgullo | der Stolz | pride
la vergüenza | die Scham | shame
la sorpresa | die Überraschung | surprise
el miedo | die Angst | fear
la esperanza | die Hoffnung | hope`, `Estoy orgulloso de ti | Ich bin stolz auf dich | I am proud of you
No pierdas la esperanza | Verlier nicht die Hoffnung | Do not lose hope`),
      L('Hábitos', '🔁', `el hábito | die Gewohnheit | habit
la rutina | die Routine | routine
la disciplina | die Disziplin | discipline
dejar de | aufhören | to stop
empezar | anfangen | to start
mejorar | verbessern | to improve`, `Quiero mejorar mis hábitos | Ich will meine Gewohnheiten verbessern | I want to improve my habits
Dejo de fumar | Ich höre auf zu rauchen | I stop smoking`),
      L('Metas', '🎯', `la meta | das Ziel | goal
el sueño | der Traum | dream
lograr | erreichen | to achieve
el esfuerzo | die Mühe | effort
el éxito | der Erfolg | success
el fracaso | der Misserfolg | failure`, `Logré mi meta | Ich habe mein Ziel erreicht | I achieved my goal
El esfuerzo vale la pena | Die Mühe lohnt sich | The effort is worth it`),
    ],
  },
]
