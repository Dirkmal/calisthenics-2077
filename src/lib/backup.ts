import { db } from '../db/database'

const BACKUP_VERSION = 1

const TABLE_NAMES = [
  'skills',
  'levels',
  'exercises',
  'mobilityRoutines',
  'sessions',
  'setLogs',
  'progressEntries',
  'mediaAssets',
] as const

type TableName = (typeof TABLE_NAMES)[number]

interface Backup {
  version: number
  exportedAt: string
  tables: Partial<Record<TableName, unknown[]>>
}

export async function exportBackup(): Promise<void> {
  const tables: Partial<Record<TableName, unknown[]>> = {}
  for (const name of TABLE_NAMES) {
    tables[name] = await db.table(name).toArray()
  }

  const backup: Backup = { version: BACKUP_VERSION, exportedAt: new Date().toISOString(), tables }
  const blob = new Blob([JSON.stringify(backup, null, 2)], { type: 'application/json' })
  const url = URL.createObjectURL(blob)

  const link = document.createElement('a')
  link.href = url
  link.download = `skill-os-backup-${new Date().toISOString().slice(0, 10)}.json`
  link.click()
  URL.revokeObjectURL(url)
}

/** Replaces every table's contents with the backup's contents. Unknown or missing tables are left untouched. */
export async function importBackup(file: File): Promise<void> {
  const text = await file.text()
  const parsed: unknown = JSON.parse(text)

  if (typeof parsed !== 'object' || parsed === null || !('tables' in parsed)) {
    throw new Error('This file doesn’t look like a Skill//OS backup.')
  }

  const backup = parsed as Backup

  await db.transaction('rw', TABLE_NAMES.map((name) => db.table(name)), async () => {
    for (const name of TABLE_NAMES) {
      const rows = backup.tables[name]
      if (!Array.isArray(rows)) continue
      await db.table(name).clear()
      await db.table(name).bulkAdd(rows)
    }
  })
}
