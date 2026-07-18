import type { Exercise, Level, Skill } from '../../types'

export const plancheExercises: Exercise[] = [
  {
    id: 'ex-planche-lean',
    name: 'Planche Lean',
    type: 'hold',
    defaultTarget: { metric: 'hold', value: 30 },
    cues: ['Full scapular protraction', 'Shoulders travel past the wrists', 'Straight body line'],
    mediaAssetId: 'media-planche-lean',
    instructions:
      'Get into a push-up plank position, hands under or slightly forward of your shoulders, fingers spread. Round your upper back hard (full scapular protraction) as if pushing the floor away from you, and shift your body weight forward over and past your hands so your shoulders travel in front of your wrists. Keep your body in a straight line from head to heels, arms locked straight, core and glutes braced. Hold at the deepest forward lean you can control without your form breaking down.',
    targetSensation: {
      feel: 'Deep in the front of the shoulders and around the ribs (serratus), from actively pushing the floor away.',
      avoid: 'The lower back — if it’s working there, your hips have sagged; reset the plank line.',
    },
    equipment: [],
  },
  {
    id: 'ex-pseudo-planche-pushup',
    name: 'Pseudo Planche Push-up',
    type: 'reps',
    defaultTarget: { metric: 'reps', value: 10 },
    cues: ['Same forward lean as the planche lean', 'Elbows track back near 45°', 'Hips stay level throughout'],
    instructions:
      'Set up in the same forward-leaned plank as the planche lean, hands turned slightly inward, fingers spread, shoulders already in front of the wrists. Keeping that forward lean the whole time, bend the elbows to lower your chest toward the floor, then press back up without letting the hips rise or the shoulders drift back over the wrists. Every rep should hold the same protracted, forward-shifted shoulder position as the static lean.',
    targetSensation: {
      feel: 'Front delts and the sides of the chest/ribs as you push away from the floor.',
      avoid: 'Elbows flaring straight out to the sides — keep them tracking back at roughly 45 degrees.',
    },
    equipment: [],
  },
  {
    id: 'ex-tuck-planche-hold',
    name: 'Tuck Planche Hold',
    type: 'hold',
    defaultTarget: { metric: 'hold', value: 20 },
    cues: ['Knees pulled tight to the chest', 'Shoulders well past the hands', 'Head tucked, gaze at hands'],
    instructions:
      'From a support position on the floor or on parallettes, lean forward until your shoulders are well past your hands, round the upper back hard, and pick your feet up off the ground, pulling your knees tight into your chest so your body curls into a tight ball balanced on straight arms. Keep your head tucked and gaze toward your hands. Hold the balance, breathing shallow and steady.',
    targetSensation: {
      feel: 'Front shoulders and serratus doing the pushing, with deep core bracing to keep the tuck tight.',
      avoid: 'Knees drifting open or hips dropping toward the hands — both mean the shoulders have slipped back.',
    },
    equipment: ['parallettes or two low, stable blocks (optional)'],
    equipmentFreeAlternative:
      'Perform directly on the floor with hands flat instead of on parallettes — the wrist angle is slightly harder but it trains the same hold.',
  },
  {
    id: 'ex-adv-tuck-planche-hold',
    name: 'Advanced Tuck Planche Hold',
    type: 'hold',
    defaultTarget: { metric: 'hold', value: 15 },
    cues: ['Hips extend, thighs toward parallel', 'Knees stay bent, feet near glutes', 'Same hard protraction as tuck'],
    instructions:
      'From the tuck planche position, extend your hips so your knees move away from your chest and your thighs come closer to parallel with the floor, while your knees stay bent and your feet stay tucked near your glutes. Keep the same hard scapular protraction and forward shoulder lean as the tuck. This lengthens the lever your shoulders have to control, so expect the hold to feel noticeably harder than the basic tuck for the same duration.',
    targetSensation: {
      feel: 'Same front-shoulder and serratus drive as the tuck, plus more demand through the lower abs to stop the hips sagging.',
      avoid: 'Letting the hips pike down — that’s the lever getting away from your shoulders.',
    },
    equipment: [],
  },
  {
    id: 'ex-straddle-planche-hold',
    name: 'Straddle Planche Hold',
    type: 'hold',
    defaultTarget: { metric: 'hold', value: 10 },
    cues: ['Legs wide and actively spread', 'Body flat and level', 'Forward lean and protraction unchanged'],
    instructions:
      'From advanced tuck, straighten both legs out to the sides into a wide straddle, keeping the body otherwise flat and level with the ground. The wide straddle shortens the effective lever compared to closed-leg holds, which is why most people reach straddle before half-lay or full planche. Keep the legs actively spread, not just relaxed apart, and maintain the same forward shoulder lean and protraction as every level before this.',
    targetSensation: {
      feel: 'Front shoulders and serratus under sustained load, inner thighs working to keep the straddle open.',
      avoid: 'Legs drifting back together, which lengthens the lever more than you’re ready for.',
    },
    equipment: [],
  },
  {
    id: 'ex-half-lay-planche-hold',
    name: 'Half-Lay Planche Hold',
    type: 'hold',
    defaultTarget: { metric: 'hold', value: 8 },
    cues: ['Legs together, hovering near parallel', 'One straight line, shoulders to heels', 'Hips level'],
    instructions:
      'From straddle planche, slowly bring the legs together while keeping them straight and hovering just above parallel to the floor — not fully extended flat yet, hence "half lay." Keep the whole body rigid in one line from shoulders to heels, hips level, and the same hard protraction as every prior level. This is the last step before the legs come fully in line at full body height in the full planche.',
    targetSensation: {
      feel: 'The heaviest front-shoulder and serratus loading of the progression so far, with the whole core and posterior chain braced to keep the line straight.',
      avoid: 'Hips piking up or sagging down — both break the straight body line.',
    },
    equipment: [],
  },
  {
    id: 'ex-single-leg-planche-hold',
    name: 'Single-Leg Planche Hold',
    type: 'hold',
    defaultTarget: { metric: 'hold', value: 8 },
    cues: ['One leg tucked to midline, one stays out', 'Alternate legs between sets', 'Hips stay square'],
    instructions:
      'An alternative route to half-lay: from straddle planche, bring one leg in to join the midline while the other stays out to the side for balance and lever reduction. Alternate which leg is tucked between sets so both sides get trained evenly. This lets you bias closed-leg strength while still using the open leg to manage difficulty.',
    targetSensation: {
      feel: 'Same front-shoulder loading as half-lay, slightly asymmetric through the hips and obliques.',
      avoid: 'Rotating the torso to compensate — keep the hips square to the floor.',
    },
    equipment: [],
  },
  {
    id: 'ex-full-planche-hold',
    name: 'Full Planche Hold',
    type: 'hold',
    defaultTarget: { metric: 'hold', value: 10 },
    cues: ['Legs fully together and straight', 'One rigid line, shoulders to toes', 'Come out rather than let it break'],
    instructions:
      'With legs fully together and straight, extend the whole body into one straight, level line from shoulders to toes, floating parallel to the floor and supported only by straight arms in full scapular protraction. This is the longest lever in the progression, and should only be attempted once half-lay or single-leg holds are solid and controlled. Keep the whole body rigid — think one solid plank, not the legs and torso moving independently.',
    targetSensation: {
      feel: 'Maximum demand through the front shoulders, serratus, and entire core/posterior chain acting together to hold the line.',
      avoid: 'Any sagging or piking at the hips — come out of the hold rather than let the line break down.',
    },
    equipment: [],
  },
]

export const plancheLevels: Level[] = [
  {
    id: 'planche-1',
    skillId: 'planche',
    order: 1,
    name: 'Planche Lean & Pseudo Planche Push-ups',
    description:
      'The foundation of the whole progression: building straight-arm scapular strength and tolerance for a forward-shifted shoulder position. Complete Wrist Conditioning & Prep before loading this position.',
    prerequisites: [],
    target: { metric: 'hold', value: 30 },
    formCues: [
      'Full scapular protraction — round the upper back, don’t let it sag',
      'Lean forward until the shoulders pass the wrists',
      'Straight arms throughout, elbows locked',
    ],
    commonMistakes: [
      'Bent elbows taking the load off the shoulders',
      'Hips sagging toward the floor',
      'Not leaning far enough forward to actually load the shoulders',
    ],
    exerciseIds: ['ex-planche-lean', 'ex-pseudo-planche-pushup'],
    unlockCriteria: { metric: 'hold', targetValue: 30, qualifyingSessions: 3 },
  },
  {
    id: 'planche-2',
    skillId: 'planche',
    order: 2,
    name: 'Tuck Planche Hold',
    description: 'First full balance off the ground, with the body curled tight to minimize the lever.',
    prerequisites: ['planche-1'],
    target: { metric: 'hold', value: 20 },
    formCues: [
      'Round the upper back hard, chin tucked',
      'Knees pulled tight to the chest',
      'Hips high, shoulders pressed well past the hands',
    ],
    commonMistakes: [
      'Knees drifting apart or away from the chest',
      'Upper back flat instead of rounded',
      'Hips sagging toward the hands',
    ],
    exerciseIds: ['ex-tuck-planche-hold'],
    unlockCriteria: { metric: 'hold', targetValue: 20, qualifyingSessions: 3 },
  },
  {
    id: 'planche-3',
    skillId: 'planche',
    order: 3,
    name: 'Advanced Tuck Planche',
    description: 'The hips open slightly, lengthening the lever the shoulders have to control.',
    prerequisites: ['planche-2'],
    target: { metric: 'hold', value: 15 },
    formCues: [
      'Thighs toward parallel with the floor',
      'Knees stay bent, feet near the glutes',
      'Same hard protraction as the tuck',
    ],
    commonMistakes: ['Hips piking down', 'Losing scapular protraction as the lever gets harder'],
    exerciseIds: ['ex-adv-tuck-planche-hold'],
    unlockCriteria: { metric: 'hold', targetValue: 15, qualifyingSessions: 3 },
  },
  {
    id: 'planche-4',
    skillId: 'planche',
    order: 4,
    name: 'Straddle Planche',
    description: 'Legs extend into a wide straddle — usually the easiest fully-extended-leg variant to learn first.',
    prerequisites: ['planche-3'],
    target: { metric: 'hold', value: 10 },
    formCues: ['Legs actively spread, not just relaxed apart', 'Body flat and level', 'Forward lean unchanged'],
    commonMistakes: ['Legs drifting back together mid-hold', 'Hips creeping upward to cheat the lever'],
    exerciseIds: ['ex-straddle-planche-hold'],
    unlockCriteria: { metric: 'hold', targetValue: 10, qualifyingSessions: 3 },
  },
  {
    id: 'planche-5',
    skillId: 'planche',
    order: 5,
    name: 'Half-Lay or Single-Leg Planche',
    description: 'Legs close toward the midline — pick half-lay, single-leg, or alternate both to build closed-leg strength.',
    prerequisites: ['planche-4'],
    target: { metric: 'hold', value: 8 },
    formCues: ['One rigid line from shoulders to heels', 'Hips level, not piked or sagged'],
    commonMistakes: ['Rushing to close the legs before straddle is solid', 'Torso rotating on single-leg variant'],
    exerciseIds: ['ex-half-lay-planche-hold', 'ex-single-leg-planche-hold'],
    unlockCriteria: { metric: 'hold', targetValue: 8, qualifyingSessions: 3 },
  },
  {
    id: 'planche-6',
    skillId: 'planche',
    order: 6,
    name: 'Full Planche',
    description: 'The headline goal: legs fully together and straight, floating in one rigid line.',
    prerequisites: ['planche-5'],
    target: { metric: 'hold', value: 10 },
    formCues: ['Legs fully together and straight', 'One solid plank from shoulders to toes'],
    commonMistakes: ['Attempting before half-lay/single-leg is controlled', 'Letting the line break down instead of coming out of the hold'],
    exerciseIds: ['ex-full-planche-hold'],
    unlockCriteria: { metric: 'hold', targetValue: 10, qualifyingSessions: 3 },
  },
]

export const plancheSkill: Skill = {
  id: 'planche',
  name: 'Planche',
  category: 'push',
  description:
    'A straight-arm horizontal push hold demanding immense shoulder, scapular, and core strength. Progress by extending your lever from a tight tuck through to a fully extended hold. Key limiters: straight-arm scapular strength, wrist load tolerance, and protraction strength.',
  levelIds: plancheLevels.map((level) => level.id),
}
