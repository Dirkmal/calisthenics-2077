let audioCtx: AudioContext | null = null

function getContext(): AudioContext | null {
  if (typeof window === 'undefined') return null
  const AudioContextClass = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
  if (!AudioContextClass) return null
  if (!audioCtx) audioCtx = new AudioContextClass()
  return audioCtx
}

/** Call from a user-gesture handler (e.g. the Start Session tap) so autoplay policies don't block the first cue. */
export function primeAudio(): void {
  const ctx = getContext()
  if (ctx?.state === 'suspended') void ctx.resume()
}

function beep(frequency: number, durationMs: number, volume = 0.16): void {
  const ctx = getContext()
  if (!ctx) return
  try {
    const oscillator = ctx.createOscillator()
    const gain = ctx.createGain()
    oscillator.type = 'sine'
    oscillator.frequency.value = frequency
    gain.gain.value = volume
    oscillator.connect(gain).connect(ctx.destination)
    oscillator.start()
    oscillator.stop(ctx.currentTime + durationMs / 1000)
  } catch {
    // Audio isn't essential — fail silently (e.g. context blocked by the browser).
  }
}

export function playStartCue(): void {
  beep(880, 140)
}

export function playTickCue(): void {
  beep(660, 70)
}

export function playEndCue(): void {
  beep(440, 260)
  setTimeout(() => beep(550, 260), 140)
}
