import type { PoseMode } from '../../store/sessionPlayerStore'

export function PoseModeToggle({ mode, onChange }: { mode: PoseMode; onChange: (mode: PoseMode) => void }) {
  return (
    <div className="flex gap-1 rounded-[3px] border border-border-dim bg-[#101114] p-1">
      <button
        type="button"
        onClick={() => onChange('anim')}
        className={`h-[30px] flex-1 rounded-[2px] font-mono text-[10px] font-bold uppercase tracking-[.16em] transition-colors ${
          mode === 'anim' ? 'bg-primary text-base' : 'text-text-muted'
        }`}
      >
        ▶ Animation
      </button>
      <button
        type="button"
        onClick={() => onChange('text')}
        className={`h-[30px] flex-1 rounded-[2px] font-mono text-[10px] font-bold uppercase tracking-[.16em] transition-colors ${
          mode === 'text' ? 'bg-primary text-base' : 'text-text-muted'
        }`}
      >
        Description
      </button>
    </div>
  )
}
