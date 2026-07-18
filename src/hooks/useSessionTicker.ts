import { useEffect, useRef } from 'react'
import { useSessionPlayerStore } from '../store/sessionPlayerStore'
import { useSettingsStore } from '../store/settingsStore'
import { playEndCue, playStartCue, playTickCue } from '../lib/audio'
import { vibrate } from '../lib/haptics'
import { logStepIfExercise } from '../lib/sessionLogging'

/** Drives the 1s countdown for the active session, firing audio/haptic cues at the start, final 3s, and end of each step. */
export function useSessionTicker(): void {
  const running = useSessionPlayerStore((s) => s.running)
  const phase = useSessionPlayerStore((s) => s.phase)
  const currentIndex = useSessionPlayerStore((s) => s.currentIndex)

  const prevIndexRef = useRef<number | null>(null)

  useEffect(() => {
    if (phase !== 'running') return
    if (prevIndexRef.current === currentIndex) return
    prevIndexRef.current = currentIndex
    const { soundEnabled, hapticsEnabled } = useSettingsStore.getState()
    if (soundEnabled) playStartCue()
    if (hapticsEnabled) vibrate(30)
  }, [currentIndex, phase])

  useEffect(() => {
    if (!running || phase !== 'running') return

    const id = window.setInterval(() => {
      const state = useSessionPlayerStore.getState()
      const { soundEnabled, hapticsEnabled } = useSettingsStore.getState()
      if (state.timerLeft <= 1) {
        if (soundEnabled) playEndCue()
        if (hapticsEnabled) vibrate([60, 40, 60])
        const finishedStep = state.steps[state.currentIndex]
        void logStepIfExercise(finishedStep, state.timerTotal)
        state.goToStep(state.currentIndex + 1)
        return
      }
      const next = state.timerLeft - 1
      state.setTimerLeft(next)
      if (next <= 3) {
        if (soundEnabled) playTickCue()
        if (hapticsEnabled) vibrate(15)
      }
    }, 1000)

    return () => window.clearInterval(id)
  }, [running, phase, currentIndex])
}
