import type { TargetSensation } from '../../types'

export function SensationCue({ sensation }: { sensation: TargetSensation }) {
  return (
    <div
      className="mt-3 rounded-[3px] border px-3 py-2"
      style={{ borderColor: 'rgba(5,217,232,.28)', background: 'rgba(5,217,232,.05)' }}
    >
      <span className="font-mono text-[10px] uppercase tracking-[.18em] text-secondary">Feel It → </span>
      <span className="font-mono text-[12px] text-text-primary">{sensation.feel}</span>
      {sensation.avoid && (
        <p className="mt-1 font-mono text-[11px] text-text-secondary">Avoid: {sensation.avoid}</p>
      )}
    </div>
  )
}
