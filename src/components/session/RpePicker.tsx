const RPE_VALUES = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

export function RpePicker({ value, onChange }: { value: number; onChange: (rpe: number) => void }) {
  return (
    <div>
      <p className="font-mono text-[10px] uppercase tracking-[.2em] text-secondary">Rate That Set (RPE)</p>
      <div className="mt-2 grid grid-cols-5 gap-1.5">
        {RPE_VALUES.map((n) => (
          <button
            key={n}
            type="button"
            onClick={() => onChange(n)}
            className={`h-9 rounded-[2px] font-mono text-[12px] font-bold tabular-nums transition-colors ${
              n === value ? 'bg-primary text-base' : 'border border-border-dim text-text-secondary'
            }`}
          >
            {n}
          </button>
        ))}
      </div>
    </div>
  )
}
