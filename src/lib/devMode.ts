/**
 * Los botones de prueba (simular voz, simular racha perdida…) solo existen
 * al trabajar en local con `npm run dev`. En la web publicada no aparecen nunca,
 * y Vite los quita del código al compilar.
 */
export const DEV_MODE = import.meta.env.DEV
