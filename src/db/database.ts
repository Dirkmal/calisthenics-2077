import Dexie, { type EntityTable } from 'dexie'
import type {
  Exercise,
  Level,
  MediaAsset,
  MobilityRoutine,
  ProgressEntry,
  Session,
  SetLog,
  Skill,
} from '../types'

export class SkillOsDatabase extends Dexie {
  skills!: EntityTable<Skill, 'id'>
  levels!: EntityTable<Level, 'id'>
  exercises!: EntityTable<Exercise, 'id'>
  mobilityRoutines!: EntityTable<MobilityRoutine, 'id'>
  sessions!: EntityTable<Session, 'id'>
  setLogs!: EntityTable<SetLog, 'id'>
  progressEntries!: EntityTable<ProgressEntry, 'id'>
  mediaAssets!: EntityTable<MediaAsset, 'id'>

  constructor() {
    super('skill-os')

    this.version(1).stores({
      skills: 'id, category',
      levels: 'id, skillId, order',
      exercises: 'id, type',
      mobilityRoutines: 'id, recommendedPlacement',
      sessions: 'id, date, status',
      setLogs: 'id, sessionId, exerciseId, timestamp',
      progressEntries: 'id, skillId, levelId, date',
      mediaAssets: 'id, type',
    })
  }
}

export const db = new SkillOsDatabase()
