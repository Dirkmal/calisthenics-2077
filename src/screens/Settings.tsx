import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Toggle } from '../components/Toggle'
import { useSettingsStore } from '../store/settingsStore'
import { exportBackup, importBackup } from '../lib/backup'

export function Settings() {
  const soundEnabled = useSettingsStore((s) => s.soundEnabled)
  const hapticsEnabled = useSettingsStore((s) => s.hapticsEnabled)
  const reducedMotionOverride = useSettingsStore((s) => s.reducedMotionOverride)
  const setSoundEnabled = useSettingsStore((s) => s.setSoundEnabled)
  const setHapticsEnabled = useSettingsStore((s) => s.setHapticsEnabled)
  const setReducedMotionOverride = useSettingsStore((s) => s.setReducedMotionOverride)

  const fileInputRef = useRef<HTMLInputElement>(null)
  const [importStatus, setImportStatus] = useState<'idle' | 'success' | 'error'>('idle')
  const [importMessage, setImportMessage] = useState('')

  const handleImportFile = async (file: File) => {
    try {
      await importBackup(file)
      setImportStatus('success')
      setImportMessage('Backup restored. Reloading…')
      window.setTimeout(() => window.location.reload(), 1200)
    } catch (error) {
      setImportStatus('error')
      setImportMessage(error instanceof Error ? error.message : 'Import failed.')
    }
  }

  return (
    <div className="px-[18px] pb-6 pt-6">
      <Link to="/you" className="font-mono text-[10px] uppercase tracking-[.18em] text-text-muted">
        ← You
      </Link>

      <h1 className="mt-3 font-display text-[24px] font-semibold uppercase tracking-[.02em] text-text-primary">
        Settings
      </h1>

      <h2 className="mt-6 font-mono text-[10px] uppercase tracking-[.2em] text-text-muted">
        Session Feedback
      </h2>
      <div className="mt-3 flex flex-col gap-3">
        <div className="flex items-center justify-between rounded-[3px] border border-border bg-surface p-3">
          <div>
            <p className="font-mono text-[13px] text-text-primary">Sound</p>
            <p className="mt-0.5 font-mono text-[11px] text-text-secondary">Start, warning, and end cues</p>
          </div>
          <Toggle checked={soundEnabled} onChange={setSoundEnabled} label="Sound" />
        </div>
        <div className="flex items-center justify-between rounded-[3px] border border-border bg-surface p-3">
          <div>
            <p className="font-mono text-[13px] text-text-primary">Haptics</p>
            <p className="mt-0.5 font-mono text-[11px] text-text-secondary">Vibration cues during sets</p>
          </div>
          <Toggle checked={hapticsEnabled} onChange={setHapticsEnabled} label="Haptics" />
        </div>
        <div className="flex items-center justify-between rounded-[3px] border border-border bg-surface p-3">
          <div>
            <p className="font-mono text-[13px] text-text-primary">Reduced Motion</p>
            <p className="mt-0.5 font-mono text-[11px] text-text-secondary">
              Calms glow pulses and disables the glitch effect, on top of your device setting
            </p>
          </div>
          <Toggle checked={reducedMotionOverride} onChange={setReducedMotionOverride} label="Reduced motion" />
        </div>
      </div>

      <h2 className="mt-7 font-mono text-[10px] uppercase tracking-[.2em] text-text-muted">Your Data</h2>
      <p className="mt-2 font-mono text-[11px] leading-relaxed text-text-secondary">
        Everything lives on this device only. Export a backup to move to a new phone or keep a copy — import
        replaces everything currently stored here.
      </p>
      <div className="mt-3 flex flex-col gap-3">
        <button
          type="button"
          onClick={() => void exportBackup()}
          className="h-12 rounded-[3px] border border-border font-mono text-[12px] font-bold uppercase tracking-[.14em] text-text-primary"
        >
          Export Backup (.json)
        </button>
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className="h-12 rounded-[3px] border border-border font-mono text-[12px] font-bold uppercase tracking-[.14em] text-text-primary"
        >
          Import Backup
        </button>
        <input
          ref={fileInputRef}
          type="file"
          accept="application/json"
          className="hidden"
          onChange={(e) => {
            const file = e.target.files?.[0]
            if (file) void handleImportFile(file)
            e.target.value = ''
          }}
        />
        {importStatus !== 'idle' && (
          <p
            className={`font-mono text-[11px] ${importStatus === 'success' ? 'text-success' : 'text-danger'}`}
          >
            {importMessage}
          </p>
        )}
      </div>
    </div>
  )
}
