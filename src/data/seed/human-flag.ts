import type { Exercise, Level, Skill } from '../../types'

export const humanFlagExercises: Exercise[] = [
  {
    id: 'ex-side-plank-hold',
    name: 'Side Plank Hold',
    type: 'hold',
    defaultTarget: { metric: 'hold', value: 30 },
    cues: ['Shoulder, hip, and ankle stacked in one line', 'Hips lifted and level', '30s each side'],
    instructions:
      'Lie on your side with legs stacked and straight, propped up on one forearm directly under your shoulder. Lift your hips off the ground so your body forms a straight line from head to feet, stacking the shoulder, hip, and ankle. Keep the top hip stacked over the bottom hip rather than rolling forward or back. Hold, then repeat on the other side.',
    targetSensation: {
      feel: 'The obliques and outer hip of the down side, working to keep the hips lifted and level.',
      avoid: 'Hips sagging toward the floor or rolling forward — reset the stack if either happens.',
    },
    equipment: [],
  },
  {
    id: 'ex-prone-lat-raises',
    name: 'Prone Y-T-W Raises',
    type: 'reps',
    defaultTarget: { metric: 'reps', value: 12 },
    cues: ['Pull shoulder blades down and together', 'Cycle Y, T, W shapes', 'Small lift, no momentum'],
    instructions:
      'Lie face-down on the floor with arms extended overhead in a "Y" shape, thumbs pointing up. Squeeze the shoulder blades down and together to lift your arms and chest slightly off the floor, hold briefly, then lower. Repeat the same lift in a "T" shape (arms out to the sides) and a "W" shape (elbows bent, pulled back like rowing). Cycle through Y, T, and W for 4 reps each, 12 total.',
    targetSensation: {
      feel: 'Between the shoulder blades and down into the lats along the sides of the back.',
      avoid: 'Shrugging the shoulders up toward the ears instead of pulling them down and back.',
    },
    equipment: [],
  },
  {
    id: 'ex-towel-grip-squeeze',
    name: 'Towel Grip Squeeze',
    type: 'isometric',
    defaultTarget: { metric: 'hold', value: 20 },
    cues: ['Squeeze as hard as you can', 'Breathe normally through it', 'Switch hands'],
    instructions:
      'Roll up a hand towel and grip it tightly in one fist, squeezing as hard as you can for the full hold, then switch hands. This builds the crushing grip strength needed to stay locked onto a pole under bodyweight load.',
    targetSensation: {
      feel: 'Deep, burning fatigue through the forearm and hand.',
      avoid: 'Holding your breath — breathe normally through the squeeze.',
    },
    equipment: ['hand towel'],
    equipmentFreeAlternative: 'Make a tight fist and squeeze without a towel if none is available — same effect, slightly less feedback.',
  },
  {
    id: 'ex-vertical-flag-hold',
    name: 'Vertical Flag Hold',
    type: 'hold',
    defaultTarget: { metric: 'hold', value: 5 },
    cues: ['Top hand high, pulling in', 'Bottom hand low, pushing out', 'Body close and parallel to the pole'],
    instructions:
      'Grip the pole with your top hand high overhead, pulling in toward your body, and your bottom hand lower down, pushing away from your body — this pull-push pairing is what holds you against the pole. Walk your feet up the pole or use a jump to get your hips near the pole and body near vertical, then let go with your feet, keeping the body close to and parallel with the pole. Hold as long as you can control the position, then step back down or lower with control.',
    targetSensation: {
      feel: 'The top-arm lat and rear shoulder pulling in; the bottom-arm chest and front shoulder pushing out; obliques bracing hard against the sideways pull of gravity.',
      avoid: 'Letting the hips swing away from the pole — come off the pole with control rather than let it happen.',
    },
    equipment: ['vertical pole (playground pole, flag rig, or sturdy tree/post)'],
    equipmentFreeAlternative:
      'Practice the pull/push mechanic in a doorframe: top hand grips high and pulls in, bottom hand presses low and pushes out, and you lean your bodyweight sideways into the hold. It won’t replicate the full flag, but it grooves the exact muscle pairing you need before you touch a pole.',
  },
  {
    id: 'ex-tuck-flag-hold',
    name: 'Tuck Flag Hold',
    type: 'hold',
    defaultTarget: { metric: 'hold', value: 5 },
    cues: ['Hips rotate to horizontal', 'Knees tucked tight to the chest', 'Hips and shoulders square, not twisted'],
    instructions:
      'From the vertical flag grip (top hand pulling high, bottom hand pushing low), drive your hips up and out so your body rotates to horizontal, and pull your knees tight into your chest to keep the lever short. Keep the same pull/push arm pairing throughout, and brace the obliques hard to resist rotating face-down or face-up.',
    targetSensation: {
      feel: 'Top lat and bottom chest/shoulder working together, with obliques and lower abs holding the tuck against gravity.',
      avoid: 'Body twisting to face the pole instead of staying sideways — square the hips and shoulders to the ground.',
    },
    equipment: ['vertical pole (playground pole, flag rig, or sturdy tree/post)'],
    equipmentFreeAlternative:
      'Build the tuck strength off the pole with a side-plank hip tuck: from a side plank, pull both knees up toward your chest and back out, keeping the hips lifted throughout.',
  },
  {
    id: 'ex-adv-tuck-one-leg-flag-hold',
    name: 'Advanced Tuck / One-Leg Flag Hold',
    type: 'hold',
    defaultTarget: { metric: 'hold', value: 5 },
    cues: ['Thighs toward parallel, or one leg fully extended', 'Same square hips as tuck flag', 'Alternate variation or leg each set'],
    instructions:
      'From the tuck flag, either extend the hips further so the thighs approach parallel to the ground while the knees stay bent (advanced tuck), or extend one leg fully straight while the other stays tucked (one-leg). Both lengthen the lever compared to the basic tuck. Keep the same pull/push grip and squared hips as before, and alternate which variation or which leg you use between sets.',
    targetSensation: {
      feel: 'Increased demand through the obliques and lower abs as the lever lengthens, on top of the same lat/chest pulling pair.',
      avoid: 'Hips sagging toward the floor as the lever gets longer — shorten back to a full tuck if that happens.',
    },
    equipment: ['vertical pole (playground pole, flag rig, or sturdy tree/post)'],
    equipmentFreeAlternative:
      'Continue building off-pole with extended side-plank hip tucks and single-leg side-plank holds to prepare the longer lever.',
  },
  {
    id: 'ex-straddle-flag-hold',
    name: 'Straddle Flag Hold',
    type: 'hold',
    defaultTarget: { metric: 'hold', value: 5 },
    cues: ['Legs wide and actively lifted', 'Body level and sideways to the pole', 'Same pull/push grip'],
    instructions:
      'From advanced tuck or one-leg flag, extend both legs straight out into a wide straddle, keeping the body level and sideways to the pole. The wide straddle shortens the effective lever similarly to straddle planche, making it a common stepping stone before the legs come fully together. Keep both legs actively spread and the same pull/push grip throughout.',
    targetSensation: {
      feel: 'Sustained lat/chest pulling pair, with inner thighs and obliques working to keep the straddle open and the body level.',
      avoid: 'Legs drooping toward the ground — keep them actively lifted to hip height.',
    },
    equipment: ['vertical pole (playground pole, flag rig, or sturdy tree/post)'],
    equipmentFreeAlternative:
      'Keep building straddle-position core and hip strength off the pole with straddle-leg side planks and lying straddle leg-lift holds.',
  },
  {
    id: 'ex-full-flag-hold',
    name: 'Full Flag Hold',
    type: 'hold',
    defaultTarget: { metric: 'hold', value: 5 },
    cues: ['Legs fully together and straight', 'One rigid horizontal line', 'Exit with control, don’t let it collapse'],
    instructions:
      'With legs fully together and straight, extend the whole body into one straight, horizontal line held sideways against the pole by the top-arm pull and bottom-arm push. This is the longest lever in the progression and should only be attempted once straddle flag is controlled. Keep the entire body rigid, hips square, and come off the pole with control the moment the line starts to break down.',
    targetSensation: {
      feel: 'Maximum demand through the top-arm lat, bottom-arm chest/shoulder, and the full obliques/core chain holding the rigid line.',
      avoid: 'Any sagging or rotating out of the straight line — exit the hold rather than let it collapse.',
    },
    equipment: ['vertical pole (playground pole, flag rig, or sturdy tree/post)'],
    equipmentFreeAlternative:
      'There’s no full floor substitute for the complete flag line — keep reinforcing the straddle-flag strength builders above until pole access is available.',
  },
]

export const humanFlagLevels: Level[] = [
  {
    id: 'human-flag-1',
    skillId: 'human-flag',
    order: 1,
    name: 'Foundation: Support Grip, Side Plank & Oblique/Lat Work',
    description:
      'Builds the grip, side-plank strength, and oblique/lat work every flag position depends on — entirely equipment free, so it can start well before pole access.',
    prerequisites: [],
    target: { metric: 'hold', value: 30 },
    formCues: ['Shoulder, hip, and ankle stacked in one line', 'Shoulder blades pulled down and together', 'Squeeze grip work as hard as tolerated'],
    commonMistakes: ['Hips sagging in side plank', 'Shrugging the shoulders instead of depressing them'],
    exerciseIds: ['ex-side-plank-hold', 'ex-prone-lat-raises', 'ex-towel-grip-squeeze'],
    unlockCriteria: { metric: 'hold', targetValue: 30, qualifyingSessions: 3 },
  },
  {
    id: 'human-flag-2',
    skillId: 'human-flag',
    order: 2,
    name: 'Vertical Flag',
    description: 'The body held near-vertical against the pole, learning the top-arm pull / bottom-arm push mechanic.',
    prerequisites: ['human-flag-1'],
    target: { metric: 'hold', value: 5 },
    formCues: ['Top hand high and pulling in', 'Bottom hand low and pushing out', 'Body kept close to the pole'],
    commonMistakes: ['Hips swinging away from the pole', 'Top and bottom arm roles reversed'],
    exerciseIds: ['ex-vertical-flag-hold'],
    unlockCriteria: { metric: 'hold', targetValue: 5, qualifyingSessions: 3 },
  },
  {
    id: 'human-flag-3',
    skillId: 'human-flag',
    order: 3,
    name: 'Tuck Flag',
    description: 'Full horizontal flag with the knees tucked tight to the chest to keep the lever short.',
    prerequisites: ['human-flag-2'],
    target: { metric: 'hold', value: 5 },
    formCues: ['Hips rotate to fully horizontal', 'Hips and shoulders stay square to the ground'],
    commonMistakes: ['Body twisting to face the pole', 'Knees drifting away from the chest'],
    exerciseIds: ['ex-tuck-flag-hold'],
    unlockCriteria: { metric: 'hold', targetValue: 5, qualifyingSessions: 3 },
  },
  {
    id: 'human-flag-4',
    skillId: 'human-flag',
    order: 4,
    name: 'Advanced Tuck or One-Leg Flag',
    description: 'The lever lengthens — either open the hips toward parallel or extend one leg while the other stays tucked.',
    prerequisites: ['human-flag-3'],
    target: { metric: 'hold', value: 5 },
    formCues: ['Alternate variation or leg between sets', 'Same square hips as tuck flag'],
    commonMistakes: ['Hips sagging as the lever lengthens'],
    exerciseIds: ['ex-adv-tuck-one-leg-flag-hold'],
    unlockCriteria: { metric: 'hold', targetValue: 5, qualifyingSessions: 3 },
  },
  {
    id: 'human-flag-5',
    skillId: 'human-flag',
    order: 5,
    name: 'Straddle Flag',
    description: 'Both legs extend into a wide straddle, a common stepping stone before the legs come fully together.',
    prerequisites: ['human-flag-4'],
    target: { metric: 'hold', value: 5 },
    formCues: ['Legs actively spread and lifted to hip height', 'Body stays level and sideways to the pole'],
    commonMistakes: ['Legs drooping toward the ground'],
    exerciseIds: ['ex-straddle-flag-hold'],
    unlockCriteria: { metric: 'hold', targetValue: 5, qualifyingSessions: 3 },
  },
  {
    id: 'human-flag-6',
    skillId: 'human-flag',
    order: 6,
    name: 'Full Flag',
    description: 'The headline goal: legs fully together and straight, one rigid horizontal line against the pole.',
    prerequisites: ['human-flag-5'],
    target: { metric: 'hold', value: 5 },
    formCues: ['Legs fully together and straight', 'Entire body rigid and hips square'],
    commonMistakes: ['Attempting before straddle flag is controlled', 'Letting the line collapse instead of exiting with control'],
    exerciseIds: ['ex-full-flag-hold'],
    unlockCriteria: { metric: 'hold', targetValue: 5, qualifyingSessions: 3 },
  },
]

export const humanFlagSkill: Skill = {
  id: 'human-flag',
  name: 'Human Flag',
  category: 'pull',
  description:
    'A sideways full-body hold against a vertical pole, driven by a top-arm pull and bottom-arm push. Progress from foundational grip and oblique work through to the fully extended flag. Key limiters: lats, obliques, shoulder stability, the pull/push arm mechanic, and grip. The strength builders stay equipment free throughout; only the anchored hold itself needs a pole.',
  levelIds: humanFlagLevels.map((level) => level.id),
}
