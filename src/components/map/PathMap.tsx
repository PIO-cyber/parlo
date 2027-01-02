import { BookOpen } from 'lucide-react'
import { Fragment, useEffect, useMemo, useRef } from 'react'
import { allLessons, COURSES, LEVEL_LABEL } from '../../data/course'
import { useProgress } from '../../store/useProgress'
import type { Lesson, LevelId, Unit } from '../../types'
import { Zavi } from '../zavi/Zavi'
import { Teo } from '../teo/Teo'
import { Avatar, slotsForOutfit } from '../wardrobe/Avatar'
import { SCENARIOS } from '../../data/chessGames'
import { LessonNode, type NodeState } from './LessonNode'

// Desplazamientos horizontales que dibujan el zigzag
const ZIGZAG = [0, 48, 80, 48, 0, -48, -80, -48]

interface Props {
  /** Etapa que se muestra (las unidades sin etapa son de la 1) */
  stage?: 1 | 2 | 3
  scrollRequest: { level: LevelId; n: number } | null
  onVisibleLevel: (l: LevelId) => void
  onStart: (lesson: Lesson, unit: Unit) => void
  /** Ajedrez: nodo «Partida con Kiko» al final de cada unidad */
  onPlayUnit?: (level: Unit['level']) => void
}

export function PathMap({ stage = 1, scrollRequest, onVisibleLevel, onStart, onPlayUnit }: Props) {
  const { progress } = useProgress()
  const course = COURSES[progress.course]
  // Unidades de esta etapa, con su número en todo el curso
  const shown = useMemo(() => course.units.map((unit, ui) => ({ unit, ui })).filter(({ unit }) => (unit.stage ?? 1) === stage), [course, stage])
  const unitRefs = useRef<Partial<Record<LevelId, HTMLElement | null>>>({})
  const activeId = allLessons(course.id).find((l) => !progress.completed[l.id])?.id

  useEffect(() => {
    if (!scrollRequest) return
    const el = unitRefs.current[scrollRequest.level]
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 80
      window.scrollTo({ top, behavior: 'smooth' })
    }
  }, [scrollRequest])

  // Actualiza el selector de nivel según la unidad visible
  useEffect(() => {
    let frame = 0
    const update = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        // la última unidad cuya cabecera ya pasó el 40 % superior de la pantalla
        const line = window.innerHeight * 0.4
        let current: LevelId = shown[0].unit.level
        for (const { unit: u } of shown) {
          const el = unitRefs.current[u.level]
          if (el && el.getBoundingClientRect().top <= line) current = u.level
        }
        onVisibleLevel(current)
      })
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [shown, onVisibleLevel])

  return (
    <div className="space-y-10">
      {shown.map(({ unit, ui }) => {
        const done = unit.lessons.filter((l) => progress.completed[l.id]).length
        return (
          <section
            key={`${unit.level}-${ui}`}
            data-level={unit.level}
            ref={(el) => {
              // el selector de nivel lleva a la primera unidad de ese nivel
              if (shown.find((s) => s.unit.level === unit.level)?.ui === ui) unitRefs.current[unit.level] = el
            }}
          >
            <div
              className="flex items-center justify-between rounded-2xl border-b-4 p-4 text-white"
              style={{ backgroundColor: unit.color, borderColor: unit.shadow }}
            >
              <div>
                <p className="text-sm font-extrabold uppercase opacity-90">
                  Unidad {ui + 1} · {LEVEL_LABEL[unit.level]}
                </p>
                <h2 className="text-xl font-extrabold">{unit.title}</h2>
                <p className="text-sm font-bold opacity-90">{unit.subtitle}</p>
              </div>
              <div className="flex flex-col items-center gap-1 rounded-xl border-2 border-white/40 px-3 py-2">
                <BookOpen size={20} strokeWidth={3} />
                <span className="text-xs font-extrabold">
                  {done}/{unit.lessons.length}
                </span>
              </div>
            </div>

            <div className="relative mt-14 flex flex-col items-center gap-10">
              {unit.lessons.map((lesson, i) => {
                const state: NodeState = progress.completed[lesson.id] ? 'completed' : lesson.id === activeId ? 'active' : 'pending'
                const off = ZIGZAG[(i + ui * 2) % ZIGZAG.length]
                // Kiko, Zavi y Teo se asoman junto a la segunda lección, del lado contrario al camino
                const mascots = i === 1 && (
                  <div
                    key={`${lesson.id}-mascots`}
                    aria-hidden
                    className="pointer-events-none -my-16 flex items-end"
                    style={{ transform: `translateX(${off >= 0 ? -110 : 110}px)` }}
                  >
                    <Avatar size={92} slots={slotsForOutfit(progress.equippedOutfit)} />
                    <Zavi size={48} outfit={progress.equippedOutfit} pose={ui % 3 === 0 ? 'happy' : 'idle'} className="-ml-4" />
                    <Teo size={56} outfit={progress.equippedOutfit} pose={ui % 3 === 1 ? 'happy' : 'idle'} className="-ml-3" />
                  </div>
                )
                return (
                  <Fragment key={lesson.id}>
                  {mascots}
                  <LessonNode
                    key={lesson.id}
                    state={state}
                    color={unit.color}
                    shadow={unit.shadow}
                    emoji={lesson.emoji}
                    title={lesson.title}
                    offset={off}
                    onClick={() => onStart(lesson, unit)}
                  />
                  </Fragment>
                )
              })}
              {onPlayUnit && !shown.some((s) => s.ui > ui && s.unit.level === unit.level) && SCENARIOS.some((s) => s.level === unit.level) && (
                <LessonNode
                  state={SCENARIOS.filter((s) => s.level === unit.level).every((s) => progress.chessWon.includes(s.id)) ? 'completed' : 'pending'}
                  color="#8E44C4"
                  shadow="#6D3FA0"
                  emoji="🦊"
                  title="Partida con Kiko"
                  offset={0}
                  onClick={() => onPlayUnit(unit.level)}
                />
              )}
            </div>
          </section>
        )
      })}
    </div>
  )
}
