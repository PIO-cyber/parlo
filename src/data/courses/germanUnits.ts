import type { Unit } from '../../types'
import { mc, ord, unit, voz } from '../builders'
import { deBasics } from './basics'
import { deBeginner2, deIntermediate2 } from './extra'
import { deStage1Beginner, deStage1Intermediate, deStage2, deStage3 } from './stages'

// Lecciones del curso (se cargan solo al abrir el curso)

export const units: Unit[] = [
    deBasics,
    unit('de', 'beginner', 'Primeros pasos', 'Saluda, preséntate, cuenta y pide comida', [
      {
        title: 'Saludos',
        emoji: '👋',
        exercises: [
          mc('¿Cómo se dice «Hola»?', ['Hallo', 'Tschüss', 'Danke', 'Bitte'], 'Hallo', { speak: 'Hallo' }),
          mc('¿Qué significa?', ['Buenos días', 'Buenas noches', 'Adiós', 'Gracias'], 'Buenos días', {
            display: 'Guten Morgen',
            speak: 'Guten Morgen',
          }),
          ord('Traduce esta frase', 'Buenas tardes, ¿cómo estás?', 'Guten Tag wie geht es dir', ['heißt', 'bist', 'ich']),
          voz('☀️', 'Buenos días', ['guten morgen'], 'Guten Morgen'),
          mc('Completa: «Danke! — ___»', ['Bitte', 'Hallo', 'Nein', 'Ja'], 'Bitte'),
        ],
      },
      {
        title: 'Presentarse',
        emoji: '🙋',
        exercises: [
          mc('¿Cómo se dice «Me llamo Ana»?', ['Ich heiße Ana', 'Du heißt Ana', 'Ich bin müde', 'Wie heißt du?'], 'Ich heiße Ana'),
          mc('¿Qué significa?', ['¿De dónde eres?', '¿Cómo te llamas?', '¿Cuántos años tienes?', '¿Dónde vives?'], '¿De dónde eres?', {
            display: 'Woher kommst du?',
            speak: 'Woher kommst du?',
          }),
          ord('Traduce esta frase', 'Yo soy de España', 'Ich komme aus Spanien', ['bin', 'du', 'nach']),
          voz('🤝', 'Encantado / Mucho gusto', ['freut mich'], 'Freut mich'),
          mc('Completa: «Du ___ Lukas.»', ['heißt', 'heiße', 'heißen', 'heißte'], 'heißt'),
        ],
      },
      {
        title: 'Números',
        emoji: '🔢',
        exercises: [
          mc('¿Cuál es el número 3?', ['drei', 'zwei', 'vier', 'acht'], 'drei', { speak: 'drei' }),
          mc('¿Qué número es?', ['10', '2', '7', '12'], '10', { display: 'zehn', speak: 'zehn' }),
          ord('Traduce esta frase', 'Tengo dos hermanos', 'Ich habe zwei Geschwister', ['drei', 'bist', 'hat']),
          voz('5️⃣', 'El número cinco', ['fünf'], 'fünf'),
          mc('¿Cómo se dice «veinte»?', ['zwanzig', 'zwölf', 'zweihundert', 'zwei'], 'zwanzig'),
        ],
      },
      {
        title: 'Comida',
        emoji: '🥨',
        exercises: [
          mc('¿Qué es «das Brot»?', ['El pan', 'El agua', 'La manzana', 'El queso'], 'El pan', { speak: 'das Brot' }),
          mc('¿Cómo se dice «el agua»?', ['das Wasser', 'der Wein', 'die Milch', 'der Saft'], 'das Wasser'),
          ord('Traduce esta frase', 'Quiero un café, por favor', 'Ich möchte einen Kaffee bitte', ['eine', 'Tee', 'hast']),
          voz('🍎', 'La manzana', ['der apfel', 'apfel'], 'der Apfel'),
          mc('«Ich habe Hunger» significa…', ['Tengo hambre', 'Tengo sed', 'Estoy lleno', 'Me gusta'], 'Tengo hambre', {
            speak: 'Ich habe Hunger',
          }),
        ],
      },
    ]),
    deBeginner2,
    ...deStage1Beginner,
    unit('de', 'intermediate', 'Vida diaria', 'Muévete por la ciudad, cuenta tu día y habla del pasado', [
      {
        title: 'En la ciudad',
        emoji: '🏙️',
        exercises: [
          mc(
            '¿Qué significa?',
            ['¿Dónde está la estación de tren?', '¿Cuándo sale el tren?', '¿Dónde está el banco?', '¿Cuánto cuesta el billete?'],
            '¿Dónde está la estación de tren?',
            { display: 'Wo ist der Bahnhof?', speak: 'Wo ist der Bahnhof?' },
          ),
          mc('Completa: «Ich gehe ___ Supermarkt.»', ['in den', 'in der', 'auf dem', 'zu der'], 'in den'),
          ord('Traduce esta frase', 'Gire a la izquierda en el semáforo', 'Biegen Sie an der Ampel links ab', ['rechts', 'die', 'geht']),
          voz('🚇', 'El metro', ['die u-bahn', 'u-bahn', 'u bahn'], 'die U-Bahn'),
          mc('«geradeaus» significa…', ['Todo recto', 'A la derecha', 'Detrás', 'Cerca'], 'Todo recto', { speak: 'geradeaus' }),
        ],
      },
      {
        title: 'Rutina diaria',
        emoji: '⏰',
        exercises: [
          mc('Completa: «Ich ___ um 7 Uhr auf.»', ['stehe', 'stehst', 'steht', 'stehen'], 'stehe'),
          mc('¿Qué significa «sich duschen»?', ['Ducharse', 'Vestirse', 'Despertarse', 'Peinarse'], 'Ducharse'),
          ord('Traduce esta frase', 'Por la tarde trabajo en casa', 'Am Nachmittag arbeite ich zu Hause', ['Abend', 'bin', 'nach']),
          voz('😴', 'Estoy cansado/a', ['ich bin müde'], 'Ich bin müde'),
          mc('¿Qué hora es «halb acht»?', ['7:30', '8:30', '8:00', '7:15'], '7:30', { speak: 'halb acht' }),
        ],
      },
      {
        title: 'El pasado (Perfekt)',
        emoji: '⏪',
        exercises: [
          mc('Completa: «Ich ___ gestern Fußball gespielt.»', ['habe', 'bin', 'hat', 'war'], 'habe'),
          mc('Completa: «Wir sind nach Berlin ___.»', ['gefahren', 'gefahrt', 'fahren', 'gefuhren'], 'gefahren'),
          ord('Traduce esta frase', 'Ayer comí pizza', 'Gestern habe ich Pizza gegessen', ['bin', 'essen', 'hat']),
          voz('📖', 'He leído un libro', ['ich habe ein buch gelesen'], 'Ich habe ein Buch gelesen'),
          mc('¿Qué verbo forma el Perfekt con «sein»?', ['gehen', 'machen', 'kaufen', 'lernen'], 'gehen'),
        ],
      },
      {
        title: 'De compras',
        emoji: '🛍️',
        exercises: [
          mc(
            '¿Qué significa?',
            ['¿Cuánto cuesta esto?', '¿Qué es esto?', '¿Tiene otra talla?', '¿Puedo pagar con tarjeta?'],
            '¿Cuánto cuesta esto?',
            { display: 'Was kostet das?', speak: 'Was kostet das?' },
          ),
          mc('Completa: «Kann ich mit Karte ___?»', ['bezahlen', 'kaufen', 'kosten', 'geben'], 'bezahlen'),
          ord('Traduce esta frase', 'Busco una chaqueta azul', 'Ich suche eine blaue Jacke', ['blauen', 'einen', 'Hose']),
          voz('💶', 'Es demasiado caro', ['das ist zu teuer', 'zu teuer'], 'Das ist zu teuer'),
          mc('«die Größe» significa…', ['La talla', 'El precio', 'El color', 'La tienda'], 'La talla'),
        ],
      },
    ]),
    deIntermediate2,
    ...deStage1Intermediate,
    unit('de', 'advanced', 'Alemán avanzado', 'Trabajo, opiniones, Konjunktiv II y viajes', [
      {
        title: 'Mundo laboral',
        emoji: '💼',
        exercises: [
          mc('¿Qué significa «das Vorstellungsgespräch»?', ['La entrevista de trabajo', 'La reunión', 'El contrato', 'El currículum'], 'La entrevista de trabajo', {
            speak: 'das Vorstellungsgespräch',
          }),
          mc('Completa: «Ich bewerbe mich ___ die Stelle.»', ['um', 'für', 'auf', 'an'], 'um'),
          ord('Traduce esta frase', 'Tengo cinco años de experiencia', 'Ich habe fünf Jahre Berufserfahrung', ['Jahren', 'bin', 'Arbeit']),
          voz('🤝', 'El trabajo en equipo', ['teamarbeit', 'die teamarbeit', 'team arbeit'], 'die Teamarbeit'),
          mc('«die Frist» significa…', ['El plazo', 'El sueldo', 'La jefa', 'La empresa'], 'El plazo'),
        ],
      },
      {
        title: 'Opiniones (weil / dass)',
        emoji: '💬',
        exercises: [
          mc(
            'Elige el orden correcto',
            [
              'Ich lerne Deutsch, weil ich in Berlin arbeite.',
              'Ich lerne Deutsch, weil ich arbeite in Berlin.',
              'Ich lerne Deutsch, weil arbeite ich in Berlin.',
              'Ich lerne Deutsch, weil in Berlin ich arbeite.',
            ],
            'Ich lerne Deutsch, weil ich in Berlin arbeite.',
          ),
          mc('Completa: «Ich glaube, ___ das eine gute Idee ist.»', ['dass', 'das', 'weil', 'ob'], 'dass'),
          ord('Traduce esta frase', 'Creo que tienes razón', 'Ich glaube dass du recht hast', ['bist', 'weil', 'das']),
          voz('🤔', 'En mi opinión…', ['meiner meinung nach'], 'Meiner Meinung nach'),
          mc('«Ich bin anderer Meinung» significa…', ['No estoy de acuerdo', 'Tengo otra pregunta', 'Estoy seguro', 'Me da igual'], 'No estoy de acuerdo', {
            speak: 'Ich bin anderer Meinung',
          }),
        ],
      },
      {
        title: 'Konjunktiv II',
        emoji: '✨',
        exercises: [
          mc('Completa: «Wenn ich Zeit ___, würde ich reisen.»', ['hätte', 'habe', 'hatte', 'haben'], 'hätte'),
          mc('¿Qué significa «Ich wäre gern Arzt»?', ['Me gustaría ser médico', 'Era médico', 'Soy médico', 'Seré médico'], 'Me gustaría ser médico', {
            speak: 'Ich wäre gern Arzt',
          }),
          ord('Traduce esta frase (formal)', '¿Podría ayudarme?', 'Könnten Sie mir helfen', ['können', 'mich', 'hilft']),
          voz('🏝️', 'Me gustaría viajar', ['ich würde gern reisen', 'ich würde gerne reisen'], 'Ich würde gern reisen'),
          mc('¿Cuál es la forma más cortés?', ['Ich hätte gern einen Tee.', 'Ich will einen Tee.', 'Gib mir einen Tee.', 'Tee!'], 'Ich hätte gern einen Tee.'),
        ],
      },
      {
        title: 'Viajes y cultura',
        emoji: '🏰',
        exercises: [
          mc('«die Sehenswürdigkeit» significa…', ['El lugar de interés turístico', 'La vista', 'El billete', 'El equipaje'], 'El lugar de interés turístico', {
            speak: 'die Sehenswürdigkeit',
          }),
          mc('Completa: «Obwohl es regnete, ___ wir spazieren.»', ['gingen', 'gehen', 'ging', 'gegangen'], 'gingen'),
          ord('Traduce esta frase', 'El tren tiene veinte minutos de retraso', 'Der Zug hat zwanzig Minuten Verspätung', ['ist', 'Minute', 'Bahn']),
          voz('🧳', 'El equipaje', ['das gepäck', 'gepäck'], 'das Gepäck'),
          mc('«Es kommt darauf an» significa…', ['Depende', 'Ya viene', 'Llega mañana', 'No importa'], 'Depende', {
            speak: 'Es kommt darauf an',
          }),
        ],
      },
    ]),
    ...deStage2,
    ...deStage3,
  ]
