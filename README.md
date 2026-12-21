# 🦊 Parlo — Aprende jugando

App web gamificada para aprender **alemán** y **programación**, con Kiko el zorro como guía.
Rachas, vidas, gemas, un mapa de lecciones en zigzag, ejercicios de voz, trajes de temporada
y una "videollamada" con IA para practicar conversación.

**▶️ Pruébala online: https://pio-cyber.github.io/parlo/**

Todo el contenido es **gratis y abierto**: puedes saltar de Principiante a Avanzado cuando quieras.

<p align="center">
  <img src="docs/screenshots/mapa.png" width="220" alt="Mapa de lecciones">
  <img src="docs/screenshots/tarjeta-voz.png" width="220" alt="Tarjeta oral sin opciones">
  <img src="docs/screenshots/resumen.png" width="220" alt="Resumen de lección con confeti">
</p>
<p align="center">
  <img src="docs/screenshots/armario.png" width="220" alt="Armario con traje equipado">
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

## Qué incluye

- **Dos cursos**: Alemán 🇩🇪 y Programación 💻, cada uno con 3 unidades (Principiante, Intermedio, Avanzado), 12 lecciones y 60 ejercicios.
- **HUD**: racha 🔥, gemas 💎, XP ⚡ y 5 vidas ❤️ (se regenera 1 cada 10 minutos, o recarga con 50 gemas).
- **Ejercicios**: selección múltiple, ordenar palabras y **tarjetas orales sin opciones**: ves un concepto y lo dices en voz alta.
  Si no tienes micrófono, hay botones de "Simular voz correcta" y "No puedo hablar ahora".
- **Feedback** verde/rojo; los ejercicios fallados se repiten al final. `Enter` comprueba y continúa.
- **Trajes de temporada**: ganas 1 pieza por lección (casco, camiseta, accesorio y fondo). Equípalos en el **Armario**.
- **Rescate de racha**: si pierdes la racha, recupérala completando 3 lecciones seguidas.
- **Videollamada con IA**: Kiko te habla con voz sintetizada, te escucha y te contesta. En alemán, con subtítulos en español;
  en programación, como una mini entrevista técnica. También puedes responder escribiendo.
- **Herramientas de prueba (Dev)** en el pie de página: perder racha, ganar pieza, saltar a Avanzado, vidas, gemas y reiniciar.

El progreso se guarda en el navegador (`localStorage`, clave `parlo-progress-v1`).

## Conectar un LLM a la videollamada (opcional)

Sin configuración, la videollamada usa un **modo offline**: guiones con detección de palabras clave, pistas y ejemplos.

Para respuestas libres con un modelo de lenguaje, copia `.env.example` como `.env.local` y rellénalo
(funciona con cualquier API compatible con `/chat/completions` de OpenAI):

```bash
VITE_LLM_API_KEY=tu-clave
VITE_LLM_BASE_URL=https://api.openai.com/v1
VITE_LLM_MODEL=gpt-4o-mini
```

Reinicia `npm run dev`. Si la API falla, la llamada sigue en modo offline.

> ⚠️ Las variables `VITE_*` se incrustan en el código que llega al navegador. Usa la clave **solo en local**:
> no publiques una versión compilada con tu clave dentro. `.env.local` ya está en `.gitignore`.

## Voz

Usa la Web Speech API del navegador, sin servicios de pago:

- **Reconocimiento** (`SpeechRecognition`): Chrome y Edge. Necesita permiso de micrófono y conexión a internet.
  En Firefox no existe, así que la app muestra directamente los botones de respaldo.
- **Síntesis** (`speechSynthesis`): usa las voces instaladas en tu sistema (`de-DE`, `en-US`, `es-ES`).

## Tecnología

React 19 · Vite · TypeScript · Tailwind CSS 4 · framer-motion · lucide-react · canvas-confetti · Web Audio API

```
src/
├── components/   # call, dev, events, hud, lesson, map, ui, wardrobe
├── data/         # cursos, trajes y guiones de la videollamada
├── hooks/        # useSpeechRecognition, useSpeak
├── lib/          # sonidos, comparación de respuestas, cliente LLM
├── store/        # estado global y guardado en localStorage
└── types/
```
