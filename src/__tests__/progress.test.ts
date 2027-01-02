import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { addTile, isOutfitComplete, migrateToTiles, nextTile, OUTFITS, ownedTiles, tilesOf } from '../data/outfits'
import { sanEs } from '../lib/chessAi'
import { checkWritten, matchesSpoken, normalize } from '../lib/matching'
import { checkStreak, dayKey, gameRewardOf, initialProgress, kikoFor, applyChest, chestDue, fuerzaCost, lessonRewardOf, rollChest, maxFuerza, priceOf, progressFromData, touchStreak } from '../store/useProgress'
import type { Progress } from '../types'

const base = (over: Partial<Progress> = {}): Progress => ({ ...initialProgress(), onboarded: true, ...over })

describe('premios de lecciones', () => {
  it('una lección nueva da XP, gemas y pieza', () => {
    const r = lessonRewardOf(base(), 'de-basics-1', true)
    expect(r.practice).toBe(false)
    expect(r.xp).toBe(15)
    expect(r.gems).toBeGreaterThan(0)
  })
  it('repetir una lección da 5 XP y 0 gemas, sin pieza', () => {
    const r = lessonRewardOf(base({ completed: { 'de-basics-1': true } }), 'de-basics-1', true)
    expect(r).toMatchObject({ practice: true, xp: 5, gems: 0, piece: null })
  })
})

describe('premios de partidas', () => {
  it('rendirse da 0 XP', () => {
    expect(gameRewardOf(base(), 'loss', 'promote', true).xp).toBe(0)
  })
  it('ganar da XP y gemas', () => {
    const r = gameRewardOf(base(), 'win', 'promote')
    expect(r.xp).toBe(50)
    expect(r.gems).toBe(5)
  })
  it('dos victorias seguidas suben el nivel de esa partida', () => {
    const once = gameRewardOf(base(), 'win', 'promote')
    const twice = gameRewardOf(base({ kikoBy: { promote: { level: once.level, streak: once.streak } } }), 'win', 'promote')
    expect(twice.levelChange).toBe(1)
    expect(twice.level).toBe(2)
  })
})

describe('nivel de Kiko', () => {
  it('una partida que no has jugado empieza en nivel 1, aunque hayas subido en otra', () => {
    const p = base({ kiko: { level: 4, streak: 0 }, kikoBy: { promote: { level: 4, streak: 0 } } })
    expect(kikoFor(p, 'mate3').level).toBe(1)
    expect(kikoFor(p, 'promote').level).toBe(4)
  })
})

describe('racha', () => {
  beforeEach(() => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date('2026-12-24T12:00:00'))
  })
  afterEach(() => vi.useRealTimers())

  it('un repaso (cualquier práctica) sube la racha de 0 a 1', () => {
    const r = touchStreak(base())
    expect(r.next.streak).toBe(1)
    expect(r.increased).toBe(true)
  })
  it('practicar al día siguiente suma un día', () => {
    expect(touchStreak(base({ streak: 3, lastActiveDay: '2026-12-23' })).next.streak).toBe(4)
  })
  it('un día sin practicar y sin protectores: se pierde la racha', () => {
    const p = checkStreak(base({ streak: 5, lastActiveDay: '2026-12-22', freezes: 0 }))
    expect(p.streak).toBe(0)
    expect(p.lostStreak).toBe(5)
    expect(p.repair.active).toBe(true)
  })
  it('un día sin practicar con un protector: se gasta y la racha sigue', () => {
    const p = checkStreak(base({ streak: 5, lastActiveDay: '2026-12-22', freezes: 1 }))
    expect(p.streak).toBe(5)
    expect(p.freezes).toBe(0)
    expect(p.lastActiveDay).toBe('2026-12-23')
    expect(dayKey()).toBe('2026-12-24')
  })
})

describe('notación española', () => {
  it('traduce las piezas', () => {
    expect(sanEs('Nf3')).toBe('Cf3')
    expect(sanEs('e8=Q+')).toBe('e8=D+')
    expect(sanEs('Kxe2')).toBe('Rxe2')
    expect(sanEs('O-O')).toBe('O-O')
  })
})

describe('comparar respuestas', () => {
  it('normalize quita tildes, mayúsculas y signos', () => {
    expect(normalize('¡Buenos DÍAS!')).toBe('buenos dias')
    expect(normalize('Tschüß')).toBe('tschuss')
  })
  it('matchesSpoken acepta lo dicho sin importar tildes ni mayúsculas', () => {
    expect(matchesSpoken(['GUTEN MORGEN'], ['Guten Morgen'])).toBe(true)
    expect(matchesSpoken(['adios'], ['Adiós'])).toBe(true)
    expect(matchesSpoken(['gato'], ['Adiós'])).toBe(false)
  })
  it('escribir: un error pequeño pasa con aviso; dos no', () => {
    expect(checkWritten('Dnake', ['Danke']).result).toBe('typo')
    expect(checkWritten('Danke schön', ['Danke', 'Danke schön']).result).toBe('exact')
    expect(checkWritten('Dnk', ['Danke']).result).toBe('wrong')
    expect(checkWritten('Ja', ['Je']).result).toBe('wrong') // menos de 4 letras: tiene que ser exacta
  })
})

describe('carga por curso', () => {
  it('cada curso se carga aparte y LESSON_COUNT coincide con sus lecciones', async () => {
    const { COURSES, LESSON_COUNT, allLessons, isCourseLoaded, loadCourse } = await import('../data/course')
    expect(isCourseLoaded('chess')).toBe(false)
    expect(COURSES.chess.units.length).toBe(0)
    for (const c of ['de', 'en', 'code', 'chess'] as const) {
      await loadCourse(c)
      expect(isCourseLoaded(c)).toBe(true)
      expect(allLessons(c).length).toBe(LESSON_COUNT[c])
    }
  }, 60_000) // cargar los 4 cursos puede tardar
})

describe('voz: palabras que suenan igual', () => {
  it('«fight» y «5» valen por «five», pero «four» no', async () => {
    const { matchesSpoken } = await import('../lib/matching')
    expect(matchesSpoken(['fight'], ['five'])).toBe(true)
    expect(matchesSpoken(['5'], ['five'])).toBe(true)
    expect(matchesSpoken(['Fünf'], ['fünf'])).toBe(true)
    expect(matchesSpoken(['four'], ['five'])).toBe(false)
    expect(matchesSpoken(['to'], ['two'])).toBe(true)
  })
})

describe('tienda', () => {
  it('el cofre da entre 10 y 40 gemas y siempre lo mismo el mismo día', async () => {
    const { chestGems } = await import('../store/useProgress')
    for (const d of ['2026-12-26', '2027-01-01', '2027-06-15']) {
      expect(chestGems(d)).toBeGreaterThanOrEqual(10)
      expect(chestGems(d)).toBeLessThanOrEqual(40)
      expect(chestGems(d)).toBe(chestGems(d))
    }
  })
  it('el doble XP solo cuenta mientras dura', async () => {
    const { boostActive } = await import('../store/useProgress')
    const p = { ...initialProgress(), boostUntil: 2000 }
    expect(boostActive(p, 1000)).toBe(true)
    expect(boostActive(p, 3000)).toBe(false)
  })
})

describe('estadísticas', () => {
  it('cuenta las palabras vistas en lecciones terminadas', async () => {
    const { loadCourse, COURSES } = await import('../data/course')
    await loadCourse('de')
    const { learnedWordCount } = await import('../lib/hints')
    expect(learnedWordCount('de', {})).toBe(0)
    const done = Object.fromEntries(COURSES.de.units[0].lessons.map((l) => [l.id, true as const]))
    expect(learnedWordCount('de', done)).toBeGreaterThan(0)
  })
})

describe('piezas de traje', () => {
  it('sale una pieza cada 2 o 3 lecciones nuevas', async () => {
    const { pieceDue } = await import('../store/useProgress')
    const due = Array.from({ length: 10 }, (_, i) => i + 1).filter(pieceDue)
    expect(due).toEqual([2, 5, 7, 10])
  })
  it('hay 9 trajes con 4 piezas cada uno', async () => {
    const { OUTFITS } = await import('../data/outfits')
    expect(OUTFITS).toHaveLength(9)
    for (const o of OUTFITS) expect(o.pieces).toHaveLength(4)
  })
})

describe('fuerza', () => {
  const base = { xp: 0, completed: {}, course: 'de', heartsUpdatedAt: Date.now() }
  it('convierte las 5 vidas antiguas en fuerza (cada vida vale 4)', () => {
    expect(progressFromData({ ...base, hearts: 3 })?.hearts).toBe(12)
  })
  it('convierte la fuerza de 0 a 100 en fuerza de 0 a 20', () => {
    expect(progressFromData({ ...base, hearts: 50, fuerzaV: 1 })?.hearts).toBe(10)
  })
  it('no vuelve a convertir la fuerza ya convertida', () => {
    expect(progressFromData({ ...base, hearts: 7, fuerzaV: 2 })?.hearts).toBe(7)
  })
  it('cada ejercicio gasta 1; con Diamante no gasta', () => {
    const p = initialProgress()
    expect(fuerzaCost(p, true)).toBe(1)
    expect(fuerzaCost(p, false)).toBe(1)
    expect(fuerzaCost({ ...p, planTier: 'diamante', planUntil: Date.now() + 1000 }, false)).toBe(0)
  })
  it('Oro tiene más fuerza que Plata y 10 % de descuento', () => {
    const p = initialProgress()
    const oro = { ...p, planTier: 'oro', planUntil: Date.now() + 1000 }
    const plata = { ...p, planTier: 'plata', planUntil: Date.now() + 1000 }
    expect(maxFuerza(oro)).toBeGreaterThan(maxFuerza(plata))
    expect(priceOf(oro, 50)).toBe(45)
    expect(priceOf(plata, 50)).toBe(50)
  })
  it('un plan caducado ya no cuenta', () => {
    const p = { ...initialProgress(), planTier: 'oro', planUntil: Date.now() - 1 }
    expect(maxFuerza(p)).toBe(20)
    expect(priceOf(p, 50)).toBe(50)
  })
})

describe('cofres', () => {
  /** Números "al azar" fijos, en orden */
  const seq = (...n: number[]) => () => n.shift() ?? 0
  it('respeta las probabilidades: 1 % legendario, 5 % épico, 10 % raro, 20 % poco común, el resto común', () => {
    expect(rollChest(seq(0.005, 0, 1)).tier).toBe('legendario')
    expect(rollChest(seq(0.03, 0, 1)).tier).toBe('epico')
    expect(rollChest(seq(0.1, 0, 1)).tier).toBe('raro')
    expect(rollChest(seq(0.3, 0, 1)).tier).toBe('poco')
    expect(rollChest(seq(0.5, 0, 1)).tier).toBe('comun')
    expect(rollChest(seq(0.99, 0, 1)).tier).toBe('comun')
  })
  it('las gemas quedan dentro del rango de cada cofre', () => {
    expect(rollChest(seq(0.5, 0, 1)).gems).toBe(10)
    expect(rollChest(seq(0.5, 0.999, 1)).gems).toBe(50)
    expect(rollChest(seq(0.005, 0.999, 1)).gems).toBe(1000)
  })
  it('el poco común trae 5 de fuerza; el raro, a veces recarga completa', () => {
    expect(rollChest(seq(0.3, 0, 1)).fuerza).toBe(5)
    expect(rollChest(seq(0.1, 0, 0.01)).fullFuerza).toBe(true)
    expect(rollChest(seq(0.1, 0, 0.5)).fullFuerza).toBe(false)
  })
  it('épico con suerte da Oro y legendario con suerte da Diamante, por 3 días', () => {
    const oro = rollChest(seq(0.03, 0, 0.01))
    expect(oro.plan).toBe('oro')
    const p = applyChest(initialProgress(), oro)
    expect(p.planTier).toBe('oro')
    expect(p.planUntil - Date.now()).toBeGreaterThan(2.9 * 86400000)
    expect(rollChest(seq(0.005, 0, 0.01)).plan).toBe('diamante')
  })
  it('si ya tienes un plan mejor, el plan del cofre se cambia por 200 gemas', () => {
    const p = { ...initialProgress(), planTier: 'diamante', planUntil: Date.now() + 86400000 }
    const r = applyChest(p, { tier: 'epico', gems: 150, fuerza: 0, fullFuerza: false, plan: 'oro' })
    expect(r.planTier).toBe('diamante')
    expect(r.gems).toBe(p.gems + 350)
  })
})

describe('cada cuánto sale un cofre', () => {
  it('sale cada 2 lecciones nuevas', () => {
    expect([1, 2, 3, 4, 5, 6].map(chestDue)).toEqual([false, true, false, true, false, true])
    expect(chestDue(0)).toBe(false)
  })
})

describe('rompecabezas de trajes', () => {
  const o = OUTFITS[0]
  it('cada traje tiene 9 piezas y con las 9 se consigue el traje entero', () => {
    let owned: string[] = []
    for (let i = 0; i < 9; i++) {
      expect(isOutfitComplete(o, owned)).toBe(false)
      owned = addTile(owned, nextTile(owned)!)
    }
    expect(ownedTiles(o, owned)).toHaveLength(9)
    expect(isOutfitComplete(o, owned)).toBe(true)
    // la siguiente pieza ya es del segundo traje
    expect(nextTile(owned)!.outfitId).toBe(OUTFITS[1].id)
  })
  it('las lecciones dan primero las piezas verdes y azules; morada y amarilla al final', () => {
    let owned: string[] = []
    const order: string[] = []
    for (let i = 0; i < 9; i++) {
      const t = nextTile(owned)!
      order.push(t.rarity)
      owned = addTile(owned, t)
    }
    expect(order.slice(-2)).toEqual(['epico', 'legendario'])
  })
  it('un cofre da la pieza de su color si falta', () => {
    expect(nextTile([], 'legendario')!.rarity).toBe('legendario')
    const all = tilesOf(o).filter((t) => t.rarity === 'epico').map((t) => t.id)
    expect(nextTile(all, 'epico')).toBeNull()
  })
  it('las prendas que ya tenías cuentan como piezas', () => {
    const two = o.pieces.slice(0, 2).map((p) => p.id)
    expect(ownedTiles(o, migrateToTiles(two))).toHaveLength(5)
    const four = o.pieces.map((p) => p.id)
    expect(ownedTiles(o, migrateToTiles(four))).toHaveLength(9)
    // no se vuelve a sumar
    expect(migrateToTiles(migrateToTiles(two))).toEqual(migrateToTiles(two))
  })
  it('el cofre aplica su pieza', () => {
    const tile = nextTile([], 'raro')!
    const p = applyChest(initialProgress(), { tier: 'raro', gems: 100, fuerza: 0, fullFuerza: false, plan: null, tile })
    expect(p.pieces).toContain(tile.id)
  })
})

describe('anuncios de Kiko', () => {
  it('quedan AD_DAILY al día y se reinician al cambiar de día', async () => {
    const { adsLeft, AD_DAILY, dayKey } = await import('../store/useProgress')
    const p = initialProgress()
    expect(adsLeft(p)).toBe(AD_DAILY)
    expect(adsLeft({ ...p, adsWatched: { day: dayKey(), n: AD_DAILY } })).toBe(0)
    expect(adsLeft({ ...p, adsWatched: { day: '2000-01-01', n: AD_DAILY } })).toBe(AD_DAILY)
  })
  it('con fuerza ilimitada no hace falta ver anuncios', async () => {
    const { adsLeft } = await import('../store/useProgress')
    expect(adsLeft({ ...initialProgress(), planTier: 'diamante', planUntil: Date.now() + 1e9 })).toBe(0)
  })
})

describe('plan Diamante y trajes nuevos', () => {
  it('con Diamante activo se reciben los trajes que salieron después de activarlo', async () => {
    const { progressFromData } = await import('../store/useProgress')
    const { EVERYTHING } = await import('../data/outfits')
    const antiguas = EVERYTHING.filter((id) => !id.startsWith('miner-'))
    const base = { xp: 100, completed: {}, course: 'de', pieces: antiguas }
    const diamante = progressFromData({ ...base, planTier: 'diamante', planUntil: Date.now() + 86_400_000 })!
    expect(diamante.pieces).toEqual(expect.arrayContaining(['miner-helmet', 'miner-shirt', 'miner-accessory', 'miner-background', 'miner-tile1']))
    // Sin plan, o con el plan ya vencido, no se regala nada
    const vencido = progressFromData({ ...base, planTier: 'diamante', planUntil: Date.now() - 1000 })!
    expect(vencido.pieces).not.toContain('miner-helmet')
    const oro = progressFromData({ ...base, planTier: 'oro', planUntil: Date.now() + 86_400_000 })!
    expect(oro.pieces).not.toContain('miner-helmet')
  })
})
