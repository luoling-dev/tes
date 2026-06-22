import { useEffect, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { Trophy, RotateCcw } from 'lucide-react'
import { Button } from '../../../components/ui/Button'
import { PaperPanel } from '../../../components/ui/PaperPanel'
import { DragonBoat as DragonBoatSvg } from '../../../assets/svg/DragonBoat'
import { useBoatEngine } from './useBoatEngine'
import { useKeyPress } from '../../../hooks/useKeyPress'
import { useReducedMotion } from '../../../hooks/useReducedMotion'
import { useLocalStorage } from '../../../hooks/useLocalStorage'
import { cn } from '../../../utils/cn'
import styles from './DragonBoat.module.css'

const LANE_COLORS = ['#c8102e', '#3b6ea5', '#d4a017', '#2e7d32']

export function DragonBoat() {
  const { t } = useTranslation('games')
  const reduced = useReducedMotion()
  const { hud, start, reset, paddle, courseM } = useBoatEngine()
  const [best, setBest] = useLocalStorage('duanwu.boat.best', null)
  const wasFinishedRef = useRef(false)

  useKeyPress(' ', paddle, { enabled: hud.phase === 'running', preventDefault: true })

  useEffect(() => {
    if (hud.phase === 'finished' && !wasFinishedRef.current) {
      wasFinishedRef.current = true
      const time = hud.finishedTimeMs
      if (time != null && (best == null || time < best)) {
        setBest(time)
      }
    }
    if (hud.phase === 'running' || hud.phase === 'idle') {
      wasFinishedRef.current = false
    }
  }, [hud.phase, hud.finishedTimeMs, best, setBest])

  const sec = (hud.timeMs / 1000).toFixed(2)
  const playerPct = (hud.distances[0] / courseM) * 100
  const placeKey = `place${hud.rank}`

  return (
    <PaperPanel className={styles.panel}>
      <header className={styles.header}>
        <h2 className={styles.title}>{t('race.title')}</h2>
        <p className={styles.subtitle}>{t('race.subtitle')}</p>
        <p className={styles.intro}>{t('race.intro')}</p>
      </header>

      <div className={styles.track} aria-label="赛道">
        {[0, 1, 2, 3].map((lane) => {
          const dist = hud.distances[lane] ?? 0
          const pct = (dist / courseM) * 100
          const isPlayer = lane === 0
          return (
            <div key={lane} className={cn(styles.lane, isPlayer && styles.lanePlayer)}>
              <div className={styles.laneTrack}>
                <div className={styles.laneLabel}>
                  {isPlayer ? '你' : `AI ${lane}`}
                </div>
                {!reduced ? (
                  <div
                    className={styles.boat}
                    style={{ left: `${pct}%`, color: LANE_COLORS[lane] }}
                  >
                    <DragonBoatSvg width={84} bodyColor={LANE_COLORS[lane]} accentColor="#ffd700" />
                  </div>
                ) : (
                  <div
                    className={styles.boatDot}
                    style={{ left: `${pct}%`, background: LANE_COLORS[lane] }}
                  />
                )}
                <div className={styles.finish} aria-hidden="true">🏁</div>
              </div>
            </div>
          )
        })}
        {reduced && (
          <p className={styles.reducedNote}>{t('race.reducedMotion.label')}</p>
        )}
      </div>

      <div className={styles.hud}>
        <HudStat label={t('race.hud.distance')} value={`${Math.floor(hud.distances[0] ?? 0)} / ${courseM} m`} highlight={playerPct > 0} />
        <HudStat label={t('race.hud.stamina')}>
          <div className={styles.staminaBar}>
            <div className={styles.staminaFill} style={{ width: `${hud.playerStamina}%` }} />
          </div>
        </HudStat>
        <HudStat label={t('race.hud.rank')} value={hud.phase === 'idle' ? '—' : t(`race.hud.${placeKey}`)} />
        <HudStat label={t('race.hud.time')} value={`${sec}s`} />
      </div>

      {hud.phase === 'finished' && (
        <div className={styles.resultAnnounce} aria-live="polite">
          <span className={styles.resultAnnounceText}>
            {t('race.result.title')} · {t(`race.hud.place${hud.rank}`)} · {sec}s
          </span>
        </div>
      )}

      <div className={styles.controls}>
        {hud.phase === 'idle' && (
          <Button variant="primary" size="lg" onClick={start}>
            {t('race.controls.start')}
          </Button>
        )}
        {hud.phase === 'running' && (
          <button
            type="button"
            onClick={paddle}
            className={styles.paddle}
            aria-label={t('race.controls.paddle')}
          >
            <span className={styles.paddleText}>{t('race.controls.paddle')}</span>
            <span className={styles.paddleHint}>{t('race.controls.paddleHint')}</span>
          </button>
        )}
        {hud.phase === 'finished' && (
          <ResultBox
            t={t}
            rank={hud.rank}
            timeMs={hud.finishedTimeMs ?? hud.timeMs}
            best={best}
            isNewBest={hud.finishedTimeMs != null && best != null && hud.finishedTimeMs <= best}
            onRestart={() => { reset(); start() }}
          />
        )}
      </div>
    </PaperPanel>
  )
}

function HudStat({ label, value, children, highlight }) {
  return (
    <div className={cn(styles.stat, highlight && styles.statHighlight)}>
      <p className={styles.statLabel}>{label}</p>
      {value != null && <p className={styles.statValue}>{value}</p>}
      {children}
    </div>
  )
}

function ResultBox({ t, rank, timeMs, best, isNewBest, onRestart }) {
  const sec = (timeMs / 1000).toFixed(2)
  const placeKey = `place${rank}`
  const message =
    rank === 1 ? t('race.result.win') :
    rank === 2 ? t('race.result.second') :
    rank === 3 ? t('race.result.third') : t('race.result.last')
  return (
    <div className={styles.result}>
      <div className={styles.resultIcon}>
        <Trophy size={48} aria-hidden="true" />
      </div>
      <h3 className={styles.resultTitle}>{t('race.result.title')}</h3>
      <p className={styles.resultMsg}>{message}</p>
      <p className={styles.resultStats}>
        {t('race.result.yourPlace', { place: t(`race.hud.${placeKey}`) })} · {t('race.result.yourTime', { time: sec })}
      </p>
      {best != null && (
        <p className={styles.resultBest}>
          {t('race.result.best', { time: (best / 1000).toFixed(2) })}
          {isNewBest && <span className={styles.newBest}> · {t('race.result.newBest')}</span>}
        </p>
      )}
      <Button variant="primary" size="lg" onClick={onRestart}>
        <RotateCcw size={16} aria-hidden="true" />
        {t('race.controls.restart')}
      </Button>
    </div>
  )
}
