import { create } from 'zustand'
import type { PlayerStep } from '../lib/sessionQueue'

export type SessionPhase = 'idle' | 'running' | 'complete'
export type PoseMode = 'anim' | 'text'

export interface SessionMeta {
  /** null for mobility-only sessions, which train no skill and skip progression evaluation. */
  skillId: string | null
  skillName: string
  levelId: string | null
  levelLabel: string
}

interface SessionPlayerState {
  sessionId: string | null
  steps: PlayerStep[]
  meta: SessionMeta | null
  currentIndex: number
  phase: SessionPhase
  running: boolean
  timerLeft: number
  timerTotal: number
  poseMode: PoseMode
  lastLoggedSetId: string | null
  lastLoggedRpe: number

  startSession: (sessionId: string, steps: PlayerStep[], meta: SessionMeta) => void
  setRunning: (running: boolean) => void
  setTimerLeft: (value: number) => void
  addTime: (seconds: number) => void
  resetCurrentStep: () => void
  goToStep: (index: number) => void
  setPoseMode: (mode: PoseMode) => void
  setLastLoggedSet: (id: string | null, rpe: number) => void
  endSession: () => void
}

export const useSessionPlayerStore = create<SessionPlayerState>((set, get) => ({
  sessionId: null,
  steps: [],
  meta: null,
  currentIndex: 0,
  phase: 'idle',
  running: false,
  timerLeft: 0,
  timerTotal: 0,
  poseMode: 'anim',
  lastLoggedSetId: null,
  lastLoggedRpe: 6,

  startSession: (sessionId, steps, meta) => {
    if (steps.length === 0) return
    const first = steps[0]
    set({
      sessionId,
      steps,
      meta,
      currentIndex: 0,
      phase: 'running',
      running: true,
      timerLeft: first.durationSeconds,
      timerTotal: first.durationSeconds,
      poseMode: 'anim',
      lastLoggedSetId: null,
      lastLoggedRpe: 6,
    })
  },

  setRunning: (running) => set({ running }),

  setTimerLeft: (value) => set({ timerLeft: value }),

  addTime: (seconds) =>
    set((state) => ({ timerLeft: state.timerLeft + seconds, timerTotal: state.timerTotal + seconds })),

  resetCurrentStep: () => {
    const { steps, currentIndex } = get()
    const original = steps[currentIndex]?.durationSeconds
    if (original === undefined) return
    set({ timerLeft: original, timerTotal: original, running: true })
  },

  goToStep: (index) => {
    const { steps } = get()
    if (index >= steps.length) {
      set({ phase: 'complete', running: false })
      return
    }
    const step = steps[index]
    set({
      currentIndex: index,
      timerLeft: step.durationSeconds,
      timerTotal: step.durationSeconds,
      running: true,
    })
  },

  setPoseMode: (mode) => set({ poseMode: mode }),

  setLastLoggedSet: (id, rpe) => set({ lastLoggedSetId: id, lastLoggedRpe: rpe }),

  endSession: () =>
    set({
      sessionId: null,
      steps: [],
      meta: null,
      currentIndex: 0,
      phase: 'idle',
      running: false,
      timerLeft: 0,
      timerTotal: 0,
      lastLoggedSetId: null,
      lastLoggedRpe: 6,
    }),
}))
