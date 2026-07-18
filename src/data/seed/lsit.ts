import type { Exercise, Level, Skill } from '../../types'

export const lsitExercises: Exercise[] = [
  {
    id: 'ex-support-hold',
    name: 'Support Hold',
    type: 'hold',
    defaultTarget: { metric: 'hold', value: 20 },
    cues: ['Shoulders pressed down away from ears', 'Arms straight, pushing away', 'Sit bones lifted clear of the ground'],
    mediaAssetId: 'media-support-hold',
    instructions:
      'Sit on the floor or on parallettes/two sturdy chairs with hands flat beside your hips, fingers pointing forward or slightly outward. Press down through straight arms to lift your entire body off the ground, actively depressing your shoulders down away from your ears rather than shrugging up. Keep your legs together and knees straight or gently bent, whichever lets you hold the lift with good shoulder position. Hold, breathing steadily.',
    targetSensation: {
      feel: 'Triceps and the sides/underside of the lats as you press down and depress the shoulders.',
      avoid: 'Shoulders creeping up toward the ears — that means depression strength has run out; lower down before it does.',
    },
    equipment: ['parallettes or two sturdy chairs (optional)'],
    equipmentFreeAlternative: 'Perform directly on the floor with palms flat beside your hips instead of on raised supports.',
  },
  {
    id: 'ex-seated-compression',
    name: 'Seated Compression Stretch',
    type: 'mobility',
    defaultTarget: { metric: 'hold', value: 20 },
    cues: ['Fold at the hip crease, not the lower back', 'Press the backs of the knees down', 'Keep the spine long'],
    instructions:
      'Sit on the floor with legs straight out in front of you. Reach your hands to your shins, ankles, or feet, and gently pull your torso down over your legs while actively pressing the backs of your knees toward the floor, keeping the legs straight. This "hollowing" fold at the hip crease — compression — is the same shape your hips need to close into for an L-sit, just without arm support. Hold at your end range for 20 seconds.',
    targetSensation: {
      feel: 'A deep fold at the crease of the hip, and a stretch down the backs of the legs.',
      avoid: 'Rounding through the lower back to get lower — keep the spine long and let the hip crease do the folding.',
    },
    equipment: [],
  },
  {
    id: 'ex-knee-raises',
    name: 'Support Hold Knee Raises',
    type: 'reps',
    defaultTarget: { metric: 'reps', value: 12 },
    cues: ['Shoulders stay depressed the whole rep', 'Knees drive up toward the chest', 'Lower with control'],
    instructions:
      'From the support hold position (hands beside hips, arms straight, body lifted), keep the shoulders depressed and bend the knees to raise them up toward your chest, then lower back down with control. This adds a dynamic compression element on top of the static support hold. Perform 12 controlled reps.',
    targetSensation: {
      feel: 'Lower abs and hip flexors on the way up; triceps and shoulders holding the support throughout.',
      avoid: 'Letting the shoulders shrug up as fatigue sets in — reset the depression before each rep if needed.',
    },
    equipment: ['parallettes or two sturdy chairs (optional)'],
    equipmentFreeAlternative: 'Perform on the floor with palms flat beside the hips instead of on raised supports.',
  },
  {
    id: 'ex-tuck-lsit-hold',
    name: 'Tuck L-sit Hold',
    type: 'hold',
    defaultTarget: { metric: 'hold', value: 20 },
    cues: ['Knees pulled tight to the chest', 'Upper back long, not rounded', 'Feet fully clear of the floor'],
    instructions:
      'From a straight-arm support hold, keep your shoulders depressed and pull both knees up tight to your chest so your feet lift off the ground, curling into a tucked ball shape. Keep the upper back long rather than rounded, and hold the balance on straight arms.',
    targetSensation: {
      feel: 'Lower abs holding the tuck, triceps and depressed shoulders supporting the hold.',
      avoid: 'Feet touching back down early, or shoulders creeping upward.',
    },
    equipment: ['parallettes or two sturdy chairs (optional)'],
    equipmentFreeAlternative: 'Perform on the floor with palms flat beside the hips.',
  },
  {
    id: 'ex-one-leg-lsit-hold',
    name: 'One-Leg Extended L-sit Hold',
    type: 'hold',
    defaultTarget: { metric: 'hold', value: 15 },
    cues: ['One leg extends straight at hip height', 'Hips stay square', 'Alternate legs between sets'],
    instructions:
      'From tuck L-sit, extend one leg straight out in front of you at hip height while the other stays tucked. Keep both hips level and the extended leg straight and lifted, not drooping. Hold, then switch which leg is extended between sets so both sides train evenly.',
    targetSensation: {
      feel: 'Lower abs and hip flexors of the extended leg working hardest, with the same triceps/shoulder support as before.',
      avoid: 'Hips rotating open toward the tucked-leg side — keep them square.',
    },
    equipment: ['parallettes or two sturdy chairs (optional)'],
    equipmentFreeAlternative: 'Perform on the floor with palms flat beside the hips.',
  },
  {
    id: 'ex-full-lsit-hold',
    name: 'Full L-sit Hold',
    type: 'hold',
    defaultTarget: { metric: 'hold', value: 20 },
    cues: ['Both legs straight and parallel to the floor', 'Feet together, toes gently pointed', 'Shoulders depressed'],
    instructions:
      'From the support hold, extend both legs straight out in front of you, parallel to the floor, feet together, forming an "L" shape with your torso. Keep the legs straight, toes gently pointed, hips folded and shoulders depressed. Hold, breathing shallow and steady since a full torso brace limits deep breathing.',
    targetSensation: {
      feel: 'Deep compression through the hip crease and lower abs, with triceps and shoulders under sustained load.',
      avoid: 'Knees bending as fatigue sets in — come down and reset rather than let the legs droop.',
    },
    equipment: ['parallettes or two sturdy chairs (optional)'],
    equipmentFreeAlternative: 'Perform on the floor with palms flat beside the hips.',
  },
  {
    id: 'ex-v-sit-progression-hold',
    name: 'V-sit Progression Hold',
    type: 'hold',
    defaultTarget: { metric: 'hold', value: 10 },
    cues: ['Legs rise above parallel', 'Chest stays lifted, shoulders depressed', 'Legs straight and together'],
    instructions:
      'From full L-sit, lift the legs above parallel, working toward bringing them up alongside the torso in a "V" shape. Keep the legs straight and together, and let the compression at the hip crease deepen as the legs rise. This is an advanced bridge exercise — expect the hold time to be short at first while hip compression and hamstring flexibility catch up.',
    targetSensation: {
      feel: 'Intense compression through the hip crease and a strong hamstring stretch as the legs rise.',
      avoid: 'Rounding the upper back to compensate — keep the chest lifted and shoulders depressed.',
    },
    equipment: ['parallettes or two sturdy chairs (optional)'],
    equipmentFreeAlternative: 'Perform on the floor with palms flat beside the hips.',
  },
]

export const lsitLevels: Level[] = [
  {
    id: 'lsit-1',
    skillId: 'lsit',
    order: 1,
    name: 'Foundation: Compression, Support Hold & Knee Raises',
    description:
      'Builds the hip compression and straight-arm support strength every L-sit variant depends on.',
    prerequisites: [],
    target: { metric: 'hold', value: 20 },
    formCues: [
      'Shoulders depressed away from the ears',
      'Arms straight, pushing the floor/support away',
      'Sit bones lifted clear of the ground',
    ],
    commonMistakes: [
      'Shoulders shrugged up instead of pressed down',
      'Rounding the upper back to fake height',
      'Bent elbows taking load off the triceps',
    ],
    exerciseIds: ['ex-support-hold', 'ex-seated-compression', 'ex-knee-raises'],
    unlockCriteria: { metric: 'hold', targetValue: 20, qualifyingSessions: 3 },
  },
  {
    id: 'lsit-2',
    skillId: 'lsit',
    order: 2,
    name: 'Tuck L-sit',
    description: 'Full support hold with the knees tucked to the chest and feet clear of the ground.',
    prerequisites: ['lsit-1'],
    target: { metric: 'hold', value: 20 },
    formCues: ['Knees pulled tight to the chest', 'Upper back long, not rounded'],
    commonMistakes: ['Feet touching back down early', 'Shoulders creeping upward under fatigue'],
    exerciseIds: ['ex-tuck-lsit-hold'],
    unlockCriteria: { metric: 'hold', targetValue: 20, qualifyingSessions: 3 },
  },
  {
    id: 'lsit-3',
    skillId: 'lsit',
    order: 3,
    name: 'One-Leg Extended L-sit',
    description: 'One leg extends straight out at hip height while the other stays tucked, alternating sides.',
    prerequisites: ['lsit-2'],
    target: { metric: 'hold', value: 15 },
    formCues: ['Extended leg straight and lifted', 'Hips stay square'],
    commonMistakes: ['Hips rotating toward the tucked-leg side', 'Extended leg drooping below hip height'],
    exerciseIds: ['ex-one-leg-lsit-hold'],
    unlockCriteria: { metric: 'hold', targetValue: 15, qualifyingSessions: 3 },
  },
  {
    id: 'lsit-4',
    skillId: 'lsit',
    order: 4,
    name: 'Full L-sit',
    description: 'Both legs straight and parallel to the floor, forming a complete "L" shape.',
    prerequisites: ['lsit-3'],
    target: { metric: 'hold', value: 20 },
    formCues: ['Legs straight, feet together', 'Hips folded, shoulders depressed'],
    commonMistakes: ['Knees bending as fatigue sets in', 'Losing the hip fold and letting legs droop'],
    exerciseIds: ['ex-full-lsit-hold'],
    unlockCriteria: { metric: 'hold', targetValue: 20, qualifyingSessions: 3 },
  },
  {
    id: 'lsit-5',
    skillId: 'lsit',
    order: 5,
    name: 'Bridge Toward V-sit',
    description: 'Legs lift above parallel, working toward the V-sit as a later goal beyond the full L-sit.',
    prerequisites: ['lsit-4'],
    target: { metric: 'hold', value: 10 },
    formCues: ['Legs straight and together, rising above parallel', 'Chest stays lifted'],
    commonMistakes: ['Rounding the upper back to compensate for tight hamstrings'],
    exerciseIds: ['ex-v-sit-progression-hold'],
    unlockCriteria: { metric: 'hold', targetValue: 10, qualifyingSessions: 3 },
  },
]

export const lsitSkill: Skill = {
  id: 'lsit',
  name: 'L-sit',
  category: 'core',
  description:
    'A compression-and-support hold that builds serious core, hip-flexor, and triceps strength. Progress from a tucked support hold through to a full extended-leg L-sit. Key limiters: hip flexor compression, hamstring flexibility, scapular depression and triceps strength.',
  levelIds: lsitLevels.map((level) => level.id),
}
