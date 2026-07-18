import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface SettingsState {
  soundEnabled: boolean
  hapticsEnabled: boolean
  /** In-app override on top of the OS `prefers-reduced-motion` preference — either one being "on" reduces motion. */
  reducedMotionOverride: boolean
  setSoundEnabled: (enabled: boolean) => void
  setHapticsEnabled: (enabled: boolean) => void
  setReducedMotionOverride: (enabled: boolean) => void
}

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      soundEnabled: true,
      hapticsEnabled: true,
      reducedMotionOverride: false,
      setSoundEnabled: (enabled) => set({ soundEnabled: enabled }),
      setHapticsEnabled: (enabled) => set({ hapticsEnabled: enabled }),
      setReducedMotionOverride: (enabled) => set({ reducedMotionOverride: enabled }),
    }),
    { name: 'skill-os-settings' },
  ),
)

function applyReducedMotionAttribute(reduced: boolean): void {
  if (reduced) {
    document.documentElement.setAttribute('data-reduced-motion', 'true')
  } else {
    document.documentElement.removeAttribute('data-reduced-motion')
  }
}

/** Call once at app startup to sync the DOM attribute CSS reads for the in-app override. */
export function initReducedMotionSync(): void {
  applyReducedMotionAttribute(useSettingsStore.getState().reducedMotionOverride)
  useSettingsStore.subscribe((state) => applyReducedMotionAttribute(state.reducedMotionOverride))
}
