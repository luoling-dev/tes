import { useEffect, useMemo, useReducer } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { Trophy, CheckCircle2, XCircle, RotateCcw } from 'lucide-react'
import { Button } from '../../../components/ui/Button'
import { PaperPanel } from '../../../components/ui/PaperPanel'
import { useReducedMotion } from '../../../hooks/useReducedMotion'
import { useLocalStorage } from '../../../hooks/useLocalStorage'
import { cn } from '../../../utils/cn'
import { shuffle } from '../../../utils/shuffle'
import styles from './Quiz.module.css'

const initialState = {
  phase: 'idle',
  current: 0,
  selected: null,
  correctCount: 0,
}

function reducer(state, action) {
  switch (action.type) {
    case 'START':
      return { ...initialState, phase: 'playing' }
    case 'ANSWER':
      return {
        ...state,
        phase: 'feedback',
        selected: action.index,
        correctCount: state.correctCount + (action.correct ? 1 : 0),
      }
    case 'NEXT': {
      const next = state.current + 1
      if (next >= action.total) return { ...state, phase: 'done' }
      return { ...state, phase: 'playing', current: next, selected: null }
    }
    case 'RESTART':
      return initialState
    default:
      return state
  }
}

export function Quiz() {
  const { t } = useTranslation('games')
  const reduced = useReducedMotion()
  const questions = useMemo(() => {
    const arr = t('quiz.questions', { returnObjects: true })
    return Array.isArray(arr) ? arr : []
  }, [t])
  const order = useMemo(() => shuffle(questions.map((_, i) => i)), [questions])
  const [state, dispatch] = useReducer(reducer, initialState)
  const [best, setBest] = useLocalStorage('duanwu.quiz.best', 0)

  const total = questions.length
  const idx = order[state.current] ?? 0
  const q = questions[idx]

  const handleAnswer = (i) => {
    if (state.phase !== 'playing' || !q) return
    dispatch({ type: 'ANSWER', index: i, correct: i === q.answer })
  }

  const next = () => dispatch({ type: 'NEXT', total })

  const achievedBest = state.phase === 'done' && state.correctCount > 0 && state.correctCount >= best
  const isNewRecord = state.phase === 'done' && state.correctCount > best

  useEffect(() => {
    if (state.phase === 'done' && state.correctCount > best) {
      setBest(state.correctCount)
    }
  }, [state.phase, state.correctCount, best, setBest])

  const resultMessage = () => {
    const c = state.correctCount
    if (c === total) return t('quiz.result.perfect')
    if (c >= Math.ceil(total * 0.7)) return t('quiz.result.great')
    if (c >= Math.ceil(total * 0.5)) return t('quiz.result.good')
    return t('quiz.result.soso')
  }

  return (
    <PaperPanel withSeal sealText="问" className={styles.panel}>
      {state.phase === 'idle' && (
        <div className={styles.intro}>
          <h2 className={styles.title}>{t('quiz.title')}</h2>
          <p className={styles.subtitle}>{t('quiz.subtitle')}</p>
          <Button variant="primary" size="lg" onClick={() => dispatch({ type: 'START' })}>
            {t('quiz.start')}
          </Button>
        </div>
      )}

      {(state.phase === 'playing' || state.phase === 'feedback') && q && (
        <div className={styles.play}>
          <div className={styles.headerRow}>
            <span className={styles.progress}>{t('quiz.progress', { current: state.current + 1, total })}</span>
            <span className={styles.score}>
              {t('quiz.score')}: <strong>{state.correctCount}</strong>
            </span>
          </div>

          <div className={styles.dots} aria-hidden="true">
            {Array.from({ length: total }).map((_, i) => (
              <span
                key={i}
                className={cn(styles.dot, i < state.current && styles.dotDone, i === state.current && styles.dotActive)}
              />
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={q.id}
              className={styles.questionBlock}
              initial={reduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
              transition={{ duration: reduced ? 0 : 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className={styles.question}>{q.prompt}</p>
              <div className={styles.options} role="radiogroup">
                {q.options?.map((opt, i) => {
                  const isSel = state.selected === i
                  const isCorrect = i === q.answer
                  const showStatus = state.phase === 'feedback'
                  return (
                    <button
                      key={i}
                      type="button"
                      role="radio"
                      aria-checked={isSel}
                      disabled={state.phase === 'feedback'}
                      onClick={() => handleAnswer(i)}
                      className={cn(
                        styles.option,
                        showStatus && isCorrect && styles.optionCorrect,
                        showStatus && isSel && !isCorrect && styles.optionWrong
                      )}
                    >
                      <span className={styles.optionIndex}>{String.fromCharCode(65 + i)}</span>
                      <span className={styles.optionText}>{opt}</span>
                      {showStatus && isCorrect && (
                        <CheckCircle2 size={18} className={styles.optionIcon} aria-hidden="true" />
                      )}
                      {showStatus && isSel && !isCorrect && (
                        <XCircle size={18} className={styles.optionIcon} aria-hidden="true" />
                      )}
                    </button>
                  )
                })}
              </div>

              {state.phase === 'feedback' && (
                <motion.div
                  className={styles.feedback}
                  initial={reduced ? { opacity: 0 } : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: reduced ? 0 : 0.25 }}
                  role="status"
                  aria-live="polite"
                >
                  <p className={styles.feedbackTitle}>
                    {state.selected === q.answer ? t('quiz.correct') : t('quiz.wrong')}
                  </p>
                  <p className={styles.feedbackBody}>{q.explain}</p>
                </motion.div>
              )}

              {state.phase === 'feedback' && (
                <div className={styles.advance}>
                  <Button variant="primary" onClick={next}>
                    {state.current + 1 >= total ? t('quiz.result.title') : t('quiz.next')}
                  </Button>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      )}

      {state.phase === 'done' && (
        <motion.div
          className={styles.result}
          initial={reduced ? false : { opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: 'spring', stiffness: 220, damping: 16 }}
        >
          <div className={styles.trophy}>
            <Trophy size={64} aria-hidden="true" />
          </div>
          <h2 className={styles.resultTitle}>{t('quiz.result.title')}</h2>
          <p className={styles.resultMessage}>{resultMessage()}</p>
          <p className={styles.resultScore}>
            {t('quiz.result.scoreLine', { correct: state.correctCount, total })}
          </p>
          {achievedBest && (
            <p className={styles.newBest}>
              {isNewRecord && <span className={styles.newBestBadge}>{t('quiz.result.newBest')}</span>}
              ★ {state.correctCount}/{total}
            </p>
          )}
          <Button variant="primary" size="lg" onClick={() => dispatch({ type: 'RESTART' })}>
            <RotateCcw size={16} aria-hidden="true" />
            {t('quiz.result.again')}
          </Button>
        </motion.div>
      )}
    </PaperPanel>
  )
}
