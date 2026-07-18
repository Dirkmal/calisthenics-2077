import type { Exercise, MobilityRoutine } from '../../types'

export const mobilityExercises: Exercise[] = [
  {
    id: 'ex-wrist-circles',
    name: 'Wrist Circles',
    type: 'mobility',
    defaultTarget: { metric: 'reps', value: 10 },
    cues: ['Slow and full range', 'Both directions', 'No pain, just stretch'],
    instructions:
      "Kneel or stand with your arms extended in front of you at shoulder height. Make loose fists or spread your fingers wide, then rotate both wrists in slow circles, 10 times clockwise and 10 counter-clockwise. Keep the motion coming from the wrist joint only, not the elbow or shoulder. Breathe normally throughout.",
    targetSensation: {
      feel: 'A mild stretch moving around the wrist joint as it rotates through its full range.',
      avoid: 'Any sharp or pinching pain — if present, shrink the circle size.',
    },
    equipment: [],
  },
  {
    id: 'ex-wrist-flexor-extensor-stretch',
    name: 'Wrist Flexor & Extensor Stretch',
    type: 'mobility',
    defaultTarget: { metric: 'hold', value: 30 },
    cues: ['Straighten the elbow', 'Press gently, don’t yank', '30s each direction, each hand'],
    instructions:
      'Extend one arm straight in front of you, palm facing up. With the other hand, gently pull the fingers back toward your body until you feel a stretch on the inside of the forearm — hold 30 seconds. Then rotate the palm to face down and gently press the back of the hand down and toward you to stretch the top of the forearm — hold 30 seconds. Repeat both on the other arm. Keep the elbow locked straight throughout so the stretch loads the wrist and forearm, not the elbow.',
    targetSensation: {
      feel: 'A steady stretch along the top or underside of the forearm, from wrist toward elbow.',
      avoid: 'Any pinching directly in the wrist joint itself — back off the range if so.',
    },
    equipment: [],
  },
  {
    id: 'ex-fingertip-loading',
    name: 'Fingertip Loading (Weight Shifts)',
    type: 'isometric',
    defaultTarget: { metric: 'hold', value: 20 },
    cues: ['Fingers spread wide', 'Shift weight slowly', 'Stop if it feels sharp, not just achy'],
    instructions:
      'Get on all fours with hands flat on the floor, fingers spread wide. Slowly rock your body weight forward so more load shifts onto your palms and fingers, as if leaning toward a push-up position, then rock back. Move through this weight shift slowly and continuously for 20 seconds, keeping fingers actively pressing into the floor throughout. This conditions the wrist to tolerate the forward-loaded angles used in planche and lever work.',
    targetSensation: {
      feel: 'Deep, even pressure across the palm and fingers as weight shifts forward.',
      avoid: 'Sharp pain at the wrist crease — reduce how far forward you shift.',
    },
    equipment: [],
  },
  {
    id: 'ex-scapular-protraction-retraction',
    name: 'Scapular Protraction & Retraction',
    type: 'mobility',
    defaultTarget: { metric: 'reps', value: 15 },
    cues: ['Arms stay straight', 'Push floor away, then pinch blades together', 'Small range, full control'],
    instructions:
      'Start in a plank or push-up position (or on hands and knees if that’s more comfortable) with arms straight. Without bending the elbows, push through your palms to round the upper back and spread your shoulder blades apart (protraction), then reverse the motion to pinch the shoulder blades together (retraction). This is a small range of motion driven entirely by the shoulder blades, not the arms. Repeat for 15 slow reps.',
    targetSensation: {
      feel: 'Working around the shoulder blades and the sides of the ribcage (serratus).',
      avoid: 'The lower back rounding or sagging — keep the core braced.',
    },
    equipment: [],
  },
  {
    id: 'ex-scapular-shrugs',
    name: 'Scapular Shrugs',
    type: 'mobility',
    defaultTarget: { metric: 'reps', value: 12 },
    cues: ['Elbows locked', 'Shrug shoulders up toward ears then depress down', 'Controlled tempo'],
    instructions:
      'From a support hold on two chairs, a low bar, or simply standing with arms overhead against a wall, keep the elbows locked straight and shrug the shoulders up toward the ears, then actively pull them back down away from the ears (depression). This trains the scapular depression needed to keep the shoulders packed during holds. Perform 12 controlled reps.',
    targetSensation: {
      feel: 'Around the traps on the way up, and the lower lats/underarm on the way down.',
    },
    equipment: ['two sturdy chairs or a low bar'],
    equipmentFreeAlternative:
      'Stand with arms raised straight overhead against a wall and perform the same shrug-and-depress motion without any support.',
  },
  {
    id: 'ex-thoracic-extension',
    name: 'Thoracic Extension Over Support',
    type: 'mobility',
    defaultTarget: { metric: 'reps', value: 10 },
    cues: ['Support sits at bra-line, not lower back', 'Hands behind head', 'Exhale as you extend'],
    instructions:
      'Sit on the floor with a foam roller (or a tightly rolled towel/yoga mat) positioned horizontally behind you at mid-back height. Lean back so the roller sits under your shoulder blades, feet flat on the floor, hands lightly cradling the back of your head. Exhale and arch your upper back over the roller, letting your head drop back, then curl back up to sitting. Repeat for 10 slow reps, keeping the arch focused in the upper back rather than the lower back.',
    targetSensation: {
      feel: 'An opening stretch through the upper/mid back as you extend over the roller.',
      avoid: 'Any pinching in the lower back — keep the arch above the ribcage.',
    },
    equipment: ['foam roller'],
    equipmentFreeAlternative: 'Use a tightly rolled towel, yoga mat, or firm cushion in place of the roller.',
  },
  {
    id: 'ex-shoulder-wall-slides',
    name: 'Shoulder Wall Slides',
    type: 'mobility',
    defaultTarget: { metric: 'reps', value: 12 },
    cues: ['Low back, forearms stay on the wall', 'Slide up slowly', 'Stop if the low back arches off'],
    instructions:
      'Stand with your back flat against a wall, feet a few inches out from it. Place your forearms and the backs of your hands against the wall in a goalpost position, elbows bent to 90 degrees. Keeping your forearms in contact with the wall the whole time, slowly slide your arms upward into a full overhead position, then slide back down. Move slowly for 12 reps, keeping your lower back flat against the wall throughout — that’s what keeps the mobility coming from the shoulder, not the spine.',
    targetSensation: {
      feel: 'A working stretch through the shoulders and upper back as the arms travel overhead.',
      avoid: 'The lower back arching away from the wall — shrink the range if it does.',
    },
    equipment: [],
  },
  {
    id: 'ex-shoulder-pass-throughs',
    name: 'Shoulder Pass-Throughs',
    type: 'mobility',
    defaultTarget: { metric: 'reps', value: 10 },
    cues: ['Wide grip to start', 'Move slow, no bouncing', 'Narrow the grip only as it gets easy'],
    instructions:
      'Hold a broomstick, PVC pipe, or towel with both hands in a wide overhand grip. Keeping the elbows straight, slowly raise the stick from in front of your hips up and over your head to behind your back, then reverse back to the front. Keep the motion slow and controlled the whole way — this is a mobility drill, not a stretch to force. Use as wide a grip as you need to keep it pain-free, and only narrow the grip over time as your shoulders open up.',
    targetSensation: {
      feel: 'A stretch through the front of the shoulders and chest as the stick passes overhead.',
      avoid: 'Elbows bending to compensate, or any pinching at the front of the shoulder.',
    },
    equipment: ['broomstick, PVC pipe, or resistance band'],
    equipmentFreeAlternative: 'Use a bath towel held taut between both hands instead of a stick.',
  },
  {
    id: 'ex-hip-flexor-couch-stretch',
    name: 'Couch Stretch (Hip Flexors)',
    type: 'mobility',
    defaultTarget: { metric: 'hold', value: 45 },
    cues: ['Squeeze the glute on the stretched side', 'Stay tall through the torso', '45s each leg'],
    instructions:
      'Kneel in front of a couch or wall with your back shin resting up against it, back foot pointing up. Bring your front foot forward into a lunge position. Keeping your torso upright, squeeze the glute of the back leg and gently press your hips forward until you feel a stretch down the front of the back thigh and hip. Hold 45 seconds, then switch legs.',
    targetSensation: {
      feel: 'A stretch down the front of the back-leg hip and thigh.',
      avoid: 'Lower back pain from arching — tuck the pelvis under slightly if that happens.',
    },
    equipment: ['couch, wall, or elevated surface'],
    equipmentFreeAlternative: 'Prop the back shin against a low step, stack of books, or folded blanket instead.',
  },
  {
    id: 'ex-hamstring-forward-fold',
    name: 'Standing Hamstring Forward Fold',
    type: 'mobility',
    defaultTarget: { metric: 'hold', value: 30 },
    cues: ['Soft knees, not locked', 'Hinge from the hips', 'Let the head hang heavy'],
    instructions:
      'Stand with feet hip-width apart and knees soft (not locked). Hinge forward from the hips, letting your torso and arms hang toward the floor. Let your head and neck relax completely. Hold 30 seconds, breathing into the stretch, then roll back up slowly one vertebra at a time.',
    targetSensation: {
      feel: 'A stretch along the back of both thighs, from the knee up toward the sit bones.',
      avoid: 'Sharp pain behind the knee — soften the knee bend further.',
    },
    equipment: [],
  },
  {
    id: 'ex-pancake-stretch',
    name: 'Pancake Stretch',
    type: 'mobility',
    defaultTarget: { metric: 'hold', value: 30 },
    cues: ['Legs wide, knees and toes point up', 'Hinge from the hips, spine long', 'Walk hands forward, don’t round'],
    instructions:
      'Sit on the floor with legs spread as wide as comfortably possible, knees straight and kneecaps pointing at the ceiling. Keeping your spine long, hinge forward from the hips and walk your hands out in front of you along the floor. Go only as far as you can while keeping your back flat — rounding the spine takes the stretch out of the hips. Hold at your end range for 30 seconds, breathing steadily.',
    targetSensation: {
      feel: 'A stretch along the inner thighs and backs of the legs.',
      avoid: 'Rounding through the lower back to reach further forward.',
    },
    equipment: [],
  },
  {
    id: 'ex-straddle-stretch',
    name: 'Seated Straddle Stretch',
    type: 'mobility',
    defaultTarget: { metric: 'hold', value: 30 },
    cues: ['Same setup as pancake, narrower angle', 'Reach toward one foot, then center, then the other'],
    instructions:
      'Sit with legs spread wide in a V, knees and toes pointing up. Reach your torso toward your right foot and hold 10 seconds, then to the center and hold 10 seconds, then to your left foot and hold 10 seconds, keeping the spine long rather than rounded in each position.',
    targetSensation: {
      feel: 'A stretch along the inner thighs, deepest on the side you’re reaching toward.',
      avoid: 'Bouncing into the stretch — move in and hold, don’t pulse.',
    },
    equipment: [],
  },
]

export const mobilityRoutines: MobilityRoutine[] = [
  {
    id: 'mobility-wrist-prep',
    name: 'Wrist Conditioning & Prep',
    focusArea: 'Wrists',
    exerciseIds: ['ex-wrist-circles', 'ex-wrist-flexor-extensor-stretch', 'ex-fingertip-loading'],
    recommendedPlacement: 'warm-up',
  },
  {
    id: 'mobility-scapular-control',
    name: 'Scapular Control',
    focusArea: 'Scapula — protraction, retraction, depression',
    exerciseIds: ['ex-scapular-protraction-retraction', 'ex-scapular-shrugs'],
    recommendedPlacement: 'warm-up',
  },
  {
    id: 'mobility-thoracic-extension',
    name: 'Thoracic Extension',
    focusArea: 'Thoracic spine',
    exerciseIds: ['ex-thoracic-extension'],
    recommendedPlacement: 'warm-up',
  },
  {
    id: 'mobility-shoulder-flexion-extension',
    name: 'Shoulder Flexion & Extension',
    focusArea: 'Shoulder flexion and extension',
    exerciseIds: ['ex-shoulder-wall-slides', 'ex-shoulder-pass-throughs'],
    recommendedPlacement: 'warm-up',
  },
  {
    id: 'mobility-lower-body-compression',
    name: 'Lower-Body Compression',
    focusArea: 'Hip flexors, hamstrings, pancake and straddle',
    exerciseIds: [
      'ex-hip-flexor-couch-stretch',
      'ex-hamstring-forward-fold',
      'ex-pancake-stretch',
      'ex-straddle-stretch',
    ],
    recommendedPlacement: 'cooldown',
  },
]
