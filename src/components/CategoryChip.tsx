import type { SkillCategory } from '../types'

const categoryLabels: Record<SkillCategory, string> = {
  push: 'Push',
  pull: 'Pull',
  core: 'Core',
  legs: 'Legs',
  skill: 'Skill',
}

export function CategoryChip({ category }: { category: SkillCategory }) {
  return (
    <span className="inline-flex items-center rounded-[3px] border border-secondary/30 bg-secondary/5 px-2 py-1 font-mono text-[10px] font-medium uppercase tracking-[.2em] text-secondary">
      {categoryLabels[category]}
    </span>
  )
}
