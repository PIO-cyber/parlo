# 🦊 Kiko - Juega y aprende

App web gamificada para aprender **alemán**, **inglés**, **programación** y **ajedrez**, con Kiko el zorro como guía
y sus amigos Zavi el guacamayo 🦜 y Teo el búho 🦉 (siempre un poco aburrido).
Rachas, vidas, gemas, un mapa de lecciones en zigzag, ejercicios de voz, trajes de temporada
y una "videollamada" con IA para practicar conversación.

**▶️ Pruébala online: https://pio-cyber.github.io/parlo/**

Todo el contenido es **gratis y abierto**: puedes saltar de Principiante a Avanzado cuando quieras.

<p align="center">
  <img src="docs/screenshots/bienvenida.png" width="220" alt="Bienvenida con Kiko, Zavi y Teo">
  <img src="docs/screenshots/mapa.png" width="220" alt="Mapa de lecciones con Kiko, Zavi y Teo">
  <img src="docs/screenshots/acierto.png" width="220" alt="Zavi y Teo celebran un acierto">
</p>
<p align="center">
  <img src="docs/screenshots/tarjeta-voz.png" width="220" alt="Tarjeta oral sin opciones">
  <img src="docs/screenshots/resumen.png" width="220" alt="Resumen de lección con confeti">
  <img src="docs/screenshots/armario.png" width="220" alt="Armario probando el traje de minero del Evento de Minas">
</p>
<p align="center">
  <img src="docs/screenshots/videollamada.png" width="220" alt="Videollamada con Kiko">
  <img src="docs/screenshots/programacion.png" width="220" alt="Lección de programación">
</p>

## Arrancarla

Necesitas [Node.js](https://nodejs.org) 20 o superior.

```bash
npm install
npm run dev
```

Abre **http://localhost:5173** en **Chrome o Edge** (son los navegadores con reconocimiento de voz).

Otros comandos:

| Comando | Qué hace |
|---|---|
| `npm run build` | Comprueba tipos y genera la versión de producción en `dist/` |
| `npm run preview` | Sirve la versión de producción en local |
| `npm test` | Ejecuta las pruebas |

## Qué incluye

- **Cuatro cursos**: Alemán 🇩🇪, Inglés 🇬🇧, Programación 💻 y Ajedrez ♟️, por etapas y niveles (Principiante, Intermedio, Avanzado), con historias, glosario y explicaciones.
- **Ejercicios**: selección múltiple, ordenar palabras, unir parejas, escribir la respuesta, **tarjetas orales sin opciones**, bloques de código y tablero de ajedrez.
  Si no tienes micrófono, pulsa "No puedo hablar ahora". Teclado: `1`–`4` eligen opción y `Enter` comprueba y continúa.
- **Feedback** verde/rojo con una explicación de **por qué**; los fallos se repiten al final. Las palabras y términos subrayados muestran su significado al tocarlos.
- **HUD**: meta diaria (anillo), racha 🔥, gemas 💎, XP ⚡ y la **batería de fuerza**, que se recarga con el tiempo.
- **Planes Plata, Oro y Diamante** que se activan **con gemas** (más fuerza, recarga más rápida, descuentos y, con Diamante, fuerza ilimitada y todos los trajes). No hay pagos con dinero.
- **Anuncios de Kiko**: un video de Kiko (dos versiones que se alternan al azar) con su voz grabada; verlo entero da +5 de fuerza, hasta 3 veces al día.
- **Cofres** cada 2 lecciones nuevas, que suben de categoría con cada toque (marrón, verde, azul, morado y amarillo).
- **Armario y tienda**: cada traje es un rompecabezas de 9 piezas; la cara de Kiko se asoma como sombra hasta completarlo.
- **Ajedrez contra Kiko** con Stockfish, y partidas guardadas.
- **Videollamada con IA**: Kiko te habla, te escucha y te contesta (ver abajo).
- **Ligas y amigos**, logros, estadísticas, copia de seguridad y cuenta (con Supabase).
- **Racha**: rescate de racha, protector y eventos de temporada. **Recordatorio diario** del navegador o push, y se instala como app (PWA).
- **Herramientas de prueba (Dev)**: solo con `npm run dev` o abriendo la web con **`?dev=1`** (y `?dev=0` para ocultarlas).

El progreso se guarda en el navegador (`localStorage`, clave `parlo-progress-v1`): si borras los datos del navegador
o cambias de dispositivo, empiezas de cero.

## Kiko IA en la videollamada (opcional)

Sin configuración, la videollamada usa un **modo offline**: guiones con detección de palabras clave, pistas y ejemplos.

Con una cuenta iniciada, Kiko conversa libremente usando Claude (modelo `claude-haiku-5-5`) a través de la
función de Supabase `supabase/functions/kiko-chat`. La clave de Claude nunca llega al navegador:

1. Ejecuta `supabase/ai_limits.sql` en el SQL Editor (máximo 40 mensajes por persona y día).
2. Guarda la clave como secreto `ANTHROPIC_API_KEY` en **Edge Functions → Secrets**
   (opcional: `KIKO_MODEL` para usar otro modelo).
3. Publica la función `kiko-chat` con «Verify JWT» activado.
4. Enciéndela en la app: añade `VITE_KIKO_AI: 'true'` al `env` del paso de build en `.github/workflows/deploy.yml`.

Si la IA falla o se acaba el límite del día, la llamada sigue en modo offline.

## Voz

Usa la Web Speech API del navegador, sin servicios de pago:

- **Reconocimiento** (`SpeechRecognition`): Chrome y Edge. Necesita permiso de micrófono y conexión a internet.
  En Firefox no existe, así que la app muestra directamente los botones de respaldo.
- **Síntesis** (`speechSynthesis`): usa las voces instaladas en tu sistema (`de-DE`, `en-US`, `es-ES`).

## Tecnología

React 19 · Vite · TypeScript · Tailwind CSS 4 · framer-motion · lucide-react · canvas-confetti · chess.js + Stockfish · Supabase · Web Audio API · Vitest

```
src/
├── components/   # account, call, chess, dev, events, goals, hud, league, lesson, map, onboarding, stories, ui, wardrobe, zavi
├── data/         # cursos, historias, glosario, logros, trajes y guiones de la videollamada
├── hooks/        # voz, recordatorios
├── lib/          # sonidos, comparación de respuestas, ajedrez, anuncios, IA, push
├── store/        # estado global y guardado en localStorage
├── types/
└── __tests__/    # pruebas con Vitest (npm test)
public/
├── audio/kiko-ad/  # voz de Kiko para el anuncio (ElevenLabs)
└── video/          # videos del anuncio (vidIQ y Canva)
```
