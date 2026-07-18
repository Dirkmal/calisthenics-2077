export function Toggle({ checked, onChange, label }: { checked: boolean; onChange: (checked: boolean) => void; label: string }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={`relative h-7 w-12 shrink-0 rounded-full border transition-colors ${
        checked ? 'border-primary bg-primary/20' : 'border-border bg-elevated'
      }`}
    >
      <span
        className={`absolute top-1/2 h-5 w-5 -translate-y-1/2 rounded-full transition-transform ${
          checked ? 'translate-x-[22px] bg-primary' : 'translate-x-[3px] bg-text-disabled'
        }`}
      />
    </button>
  )
}
