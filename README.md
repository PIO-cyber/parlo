# 🦊 Kiko - Juega y aprende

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
- **Bienvenida**: 3 pantallas con Kiko para elegir curso, nivel y meta diaria (5, 10 o 15 minutos).
- **HUD**: meta diaria (anillo), racha 🔥, gemas 💎, XP ⚡ y 5 vidas ❤️ (se regenera 1 cada 10 minutos, o recarga con 50 gemas).
- **Meta diaria y recordatorio**: el anillo se llena con cada lección; puedes activar un aviso del navegador a la hora que quieras.
  Kiko - Juega y aprende se puede instalar como app (PWA).
- **Ejercicios**: selección múltiple, ordenar palabras y **tarjetas orales sin opciones**: ves un concepto y lo dices en voz alta.
  Si no tienes micrófono, pulsa "No puedo hablar ahora".
- **Feedback** verde/rojo con la opción elegida en rojo, la correcta en verde y una explicación de **por qué**.
  Los ejercicios fallados se repiten al final. Teclado: `1`–`4` eligen opción y `Enter` comprueba y continúa.
- **Pistas**: las palabras en alemán y los términos de programación salen subrayados; tócalos para ver su significado.
  El botón **Pistas** de cada lección muestra todas sus palabras.
- **Sin vidas**: se avisa antes de entrar; puedes ganar 1 vida gratis con un **repaso de tus errores** (en el repaso no se pierden vidas).
- **Trajes de temporada**: ganas 1 pieza por lección (casco, camiseta, accesorio y fondo). Equípalos en el **Armario**.
- **Rescate de racha**: si pierdes la racha, recupérala completando 3 lecciones seguidas.
- **Videollamada con IA**: Kiko te habla con voz sintetizada, te escucha y te contesta. En alemán, con subtítulos en español;
  en programación, como una mini entrevista técnica. También puedes responder escribiendo.
  Ganas 5 XP por cada respuesta correcta y 10 más al terminar la llamada.
- **Herramientas de prueba (Dev)**: perder racha, ganar pieza, saltar a Avanzado, vidas, gemas, reiniciar y simular voz.
  Solo aparecen con `npm run dev` o abriendo la web con **`?dev=1`** (y `?dev=0` para ocultarlas).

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
