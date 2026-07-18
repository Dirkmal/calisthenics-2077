import { useEffect, useRef, useState } from 'react'
import { useLiveQuery } from 'dexie-react-hooks'
import { useNavigate } from 'react-router-dom'
import { db } from '../db/database'
import { useSessionPlayerStore } from '../store/sessionPlayerStore'
import { useSessionTicker } from '../hooks/useSessionTicker'
import { findNextExerciseStep, getExerciseProgress } from '../lib/sessionQueue'
import { logStepIfExercise, updateLastSetRpe } from '../lib/sessionLogging'
import { completeSessionAndEvaluate, type SessionEvaluation } from '../lib/progressionEngine'
import { PoseModeToggle } from '../components/session/PoseModeToggle'
import { MediaStage } from '../components/session/MediaStage'
import { RestStageContent } from '../components/session/RestStageContent'
import { TimerHud } from '../components/session/TimerHud'
import { SensationCue } from '../components/session/SensationCue'
import { TimerControls } from '../components/session/TimerControls'
import { NextPreview } from '../components/session/NextPreview'
import { SessionCompleteCard } from '../components/session/SessionCompleteCard'
import { QuickStartList } from '../components/session/QuickStartList'

export function SessionPlayer() {
  const navigate = useNavigate()
  const store = useSessionPlayerStore()
  const { sessionId, steps, meta, currentIndex, phase, running, timerLeft, timerTotal, poseMode, lastLoggedSetId, lastLoggedRpe } = store

  useSessionTicker()

  const currentStep = steps[currentIndex]
  const mediaAssetId = currentStep?.kind === 'exercise' ? currentStep.exercise.mediaAssetId : undefined

  const asset = useLiveQuery(
    () => (mediaAssetId ? db.mediaAssets.get(mediaAssetId) : undefined),
    [mediaAssetId],
  )

  const level = useLiveQuery(() => (meta?.levelId ? db.levels.get(meta.levelId) : undefined), [meta?.levelId])
  const skillLevels = useLiveQuery(
    () => db.levels.where('skillId').equals(meta?.skillId ?? '').sortBy('order'),
    [meta?.skillId],
  )

  const [evaluation, setEvaluation] = useState<SessionEvaluation | null>(null)
  const evaluatedSessionIdRef = useRef<string | null>(null)

  useEffect(() => {
    if (phase !== 'complete' || !sessionId) return
    if (evaluatedSessionIdRef.current === sessionId) return
    evaluatedSessionIdRef.current = sessionId
    if (meta?.skillId && meta.levelId && level) {
      void completeSessionAndEvaluate(sessionId, meta.skillId, level).then(setEvaluation)
    } else {
      void db.sessions.update(sessionId, { status: 'completed' })
    }
  }, [phase, sessionId, meta, level])

  if (phase === 'idle') return <QuickStartList />

  if (phase === 'complete') {
    const nextLevelName = skillLevels?.find((l) => level && l.order === level.order + 1)?.name
    return (
      <SessionCompleteCard
        evaluation={evaluation}
        nextLevelName={nextLevelName}
        onDone={() => {
          store.endSession()
          navigate('/skills')
        }}
      />
    )
  }

  if (!currentStep) return null

  const { ordinal, total } = getExerciseProgress(steps, currentIndex)
  const nextExerciseStep = findNextExerciseStep(steps, currentIndex)

  const isExercise = currentStep.kind === 'exercise'
  const title = isExercise ? currentStep.exercise.name : 'Rest'
  const setNumber = isExercise ? currentStep.setNumber : currentStep.afterSetNumber
  const stateLabel = !running ? 'Paused' : !isExercise ? 'Resting' : currentStep.exercise.defaultTarget.metric === 'hold' ? 'Hold' : 'Reps'

  const totalDuration = steps.reduce((sum, s) => sum + s.durationSeconds, 0)
  const elapsedBeforeCurrent = steps.slice(0, currentIndex).reduce((sum, s) => sum + s.durationSeconds, 0)
  const currentElapsed = timerTotal - timerLeft
  const overallFraction = totalDuration === 0 ? 0 : Math.min(1, (elapsedBeforeCurrent + currentElapsed) / totalDuration)

  const handleSkip = () => {
    void logStepIfExercise(currentStep, timerTotal - timerLeft)
    store.goToStep(currentIndex + 1)
  }

  return (
    <div className="flex min-h-[calc(100dvh-92px)] flex-col px-[18px] pt-4">
      <div className="flex items-center justify-between">
        <span className="font-mono text-[10px] uppercase tracking-[.14em] text-text-muted">
          Exercise {ordinal} / {total}
        </span>
        <span className="font-mono text-[10px] uppercase tracking-[.14em] text-secondary">
          {meta?.skillName} · {meta?.levelLabel}
        </span>
      </div>
      <div className="mt-2 h-[3px] w-full overflow-hidden rounded-full bg-elevated">
        <div
          className="h-full bg-primary"
          style={{ width: `${Math.round(overallFraction * 100)}%`, boxShadow: '0 0 6px #FCEE0A' }}
        />
      </div>

      <h1 className="mt-4 text-center font-display text-[26px] font-semibold uppercase tracking-[.01em] text-text-primary">
        {title}
      </h1>

      {isExercise && (
        <div className="mt-3">
          <PoseModeToggle mode={poseMode} onChange={store.setPoseMode} />
        </div>
      )}

      <div
        className="relative mt-3 flex-1 overflow-hidden rounded-[3px] border border-border-dim"
        style={{ minHeight: 300 }}
      >
        {isExercise ? (
          <MediaStage mode={poseMode} exercise={currentStep.exercise} asset={asset} />
        ) : (
          <RestStageContent
            nextExerciseName={nextExerciseStep?.exercise.name}
            showRpePicker={lastLoggedSetId !== null}
            rpe={lastLoggedRpe}
            onRpeChange={(rpe) => void updateLastSetRpe(rpe)}
          />
        )}
        <TimerHud
          timerLeft={timerLeft}
          timerTotal={timerTotal}
          setLabel={`Set ${setNumber}/${currentStep.totalSets}`}
          stateLabel={stateLabel}
        />
      </div>

      {isExercise && <SensationCue sensation={currentStep.exercise.targetSensation} />}

      <TimerControls onAddTime={() => store.addTime(15)} onReset={store.resetCurrentStep} onSkip={handleSkip} />

      <button
        type="button"
        onClick={() => store.setRunning(!running)}
        className={`mt-2 h-[52px] rounded-[3px] font-mono text-[14px] font-bold uppercase tracking-[.14em] ${
          running ? 'bg-primary text-base' : 'border border-primary text-primary'
        }`}
      >
        {running ? '❚❚ Pause' : '▶ Resume'}
      </button>

      <NextPreview next={nextExerciseStep} />
    </div>
  )
}
