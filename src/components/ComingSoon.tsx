export function ComingSoon({ title, phase }: { title: string; phase: string }) {
  return (
    <div className="flex min-h-[70dvh] flex-col items-center justify-center gap-3 px-6 text-center">
      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-text-muted">{phase}</p>
      <h1 className="font-display text-[24px] font-semibold uppercase tracking-[.02em] text-text-primary">
        {title}
      </h1>
      <p className="font-mono text-[13px] text-text-secondary">This screen lands in a later phase.</p>
    </div>
  )
}
