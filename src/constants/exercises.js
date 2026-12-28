// ── ID SYSTEM: READ BEFORE CHANGING ANYTHING ────────────────────────────────
// Weights, reps and notes are saved under the exercise id. Rename or remove an id and that
// data looks lost. So: only ever ADD ids, and move an exercise you stop doing to OLDER below.
// tests/data-safety.test.js checks this, and `npm run deploy` stops if an id is missing.
// The same id on several days shares one set of weights and notes.

// ── Warm-up (every gym day, ~10 min) ────────────────────────────────────────
export const WARMUP = [
  { id: 'wu_bike',         name: 'Bike or elliptical, easy',   dose: '5 min',   notes: 'RPE 3-4' },
  { id: 'wu_face_pulls',   name: 'Band face pulls',            dose: '2×12',    notes: 'Light band, squeeze rear delts, no momentum', only: 'upper' },
  { id: 'wu_scap_pushups', name: 'Scap push-ups, on fists',    dose: '1×10',    notes: 'Slow protraction, activate serratus. Fists keep the wrists straight', only: 'upper' },
  { id: 'wu_cat_cow',      name: 'Cat-cow, on fists',          dose: '1×10',    notes: 'Move with breath, small range' },
  { id: 'wu_dead_bugs',    name: 'Dead bugs (unloaded)',       dose: '1×8',     notes: 'Activate deep core before lifting' },
  { id: 'wu_glute_bridge', name: 'Glute bridge',               dose: '1×10',    notes: 'Hold 2s at the top', only: 'lower' },
  { id: 'wu_leg_sliders',  name: 'Leg sliders (sciatic glide)', dose: '10 a side', notes: 'As your physio showed you. Slide, never stretch', only: 'lower' },
  { id: 'wu_chin_tucks',   name: 'Chin tucks',                 dose: '1×10',    notes: 'Hold 5s each. Also do 3-5 between EVERY set' },
  { id: 'wu_radial_glide', name: 'Radial nerve glide (left)',  dose: '1×8',     notes: 'MANDATORY. Gentle oscillations only. Stop if pain increases' },
  { id: 'wu_ulnar_glide',  name: 'Ulnar nerve glide (left)',   dose: '1×8',     notes: 'MANDATORY. Gentle oscillations only. Stop if pain increases' },
];

// ── Every exercise, once ────────────────────────────────────────────────────
// Only equipment your gym has. No cuffs, so handles are held loosely.
const EX = {
  // Chest
  machine_bench:     { name: 'Dumbbell bench press (palms facing in)', defaultWeight: '20lb', notes: 'Take the dumbbells from hip height, not the floor. Elbows 45°, wrists straight, stop 10° before lockout. LEFT ARM: less weight if it tingles', swap: 'Cable chest press' },
  cable_chest_press: { name: 'Cable chest press (neutral grip)', defaultWeight: '18kg', notes: 'Slight upward angle, staggered stance, no lockout. CERVICAL: chin tucked', swap: 'Dumbbell bench press' },
  cable_fly_low:     { name: 'Cable fly (low-to-mid)', defaultWeight: '14kg', notes: 'Constant tension, 3s lowering, squeeze', swap: 'Cable chest press, light' },
  // Back
  lat_pulldown:          { name: 'Lat pulldown (palms facing each other)', defaultWeight: '30kg', notes: 'STRAP ON. Think "elbows to pockets". CERVICAL: chin tucked, never behind the neck', swap: 'Single-arm cable pulldown' },
  seated_cable_row:      { name: 'Seated row (neutral grip)', defaultWeight: '30kg', notes: 'STRAP ON. Sit tall, 1s squeeze, no leaning back. If your lower back does the work, take weight off', swap: 'Dumbbell row lying on an incline bench' },
  straight_arm_pulldown: { name: 'Straight-arm pulldown', defaultWeight: '14kg', notes: 'STRAP ON. Slight forward lean, long arc, squeeze at bottom', swap: 'Single-arm cable pulldown' },
  reverse_cable_fly:     { name: 'Reverse cable fly', defaultWeight: '5kg', notes: 'POSTURAL: light, squeeze the shoulder blades, hands loose', swap: 'Band pull-apart' },
  // Shoulders and arms
  cable_lat_raise:    { name: 'Cable lateral raise', defaultWeight: '5kg', notes: 'Smooth, no swinging, handle held loosely. LEFT ARM: monitor', swap: 'Light dumbbells' },
  triceps_pressdown:  { name: 'Triceps rope pressdown', defaultWeight: '14kg', notes: 'ELBOW: stop at 160-170°, as you do now. LEFT ARM: skip if cold or tingly', swap: 'Cable tricep kickback' },
  bayesian_curl:      { name: 'Bayesian cable curl (single-arm, neutral)', defaultWeight: '7kg', notes: 'STRAP ON. Face away from the low cable, thumb up, stop at 160-170°. Left arm first, the right only matches it', swap: 'Cable curls' },
  cable_curls:        { name: 'Cable curls (single-arm)', defaultWeight: '14kg', notes: 'STRAP ON. Wrist straight, thumb relaxed, stop at 160-170°. Left arm first, the right only matches it', swap: 'Bayesian curl' },
  cable_curls_hammer: { name: 'Cable curls (hammer grip)', defaultWeight: '12kg', notes: 'STRAP ON. Light. Neutral grip = less nerve stress', swap: 'Skip when short of time' },
  // Legs
  leg_press:           { name: 'Leg press', defaultWeight: '45kg', notes: 'SPINE: stop before your hips curl up off the pad. Never lock the knees', swap: 'Leg extension + leg curl' },
  leg_press_low:       { name: 'Leg press, feet lower', defaultWeight: '45kg', startFrom: 'leg_press', notes: 'More quads. SPINE: stop before your hips curl up off the pad. Never lock the knees', swap: 'Leg extension' },
  hip_thrust:          { name: 'Hip thrust (bench + dumbbell)', defaultWeight: '50lb', notes: 'Dumbbell on the hips, hands only steady it. 2s squeeze, ribs down, never arch', swap: 'Cable pull-through' },
  seated_leg_curl:     { name: 'Leg curl', defaultWeight: '27kg', notes: '3s each way', swap: 'Glute bridge, heels far away' },
  leg_curl_heavy:      { name: 'Leg curl, slow and heavier', defaultWeight: '27kg', startFrom: 'seated_leg_curl', notes: 'HAMSTRING TENDON: 3s each way. Its own weight, because the reps are lower than on Sunday' },
  seated_leg_ext:      { name: 'Leg extension', defaultWeight: '20kg', notes: 'KNEE TENDON: 3s each way, no snapping. Stop short of straight if the leg tingles' },
  seated_calf:         { name: 'Seated calf raise', defaultWeight: '40kg', notes: '3s up, 3s down, full stretch. No machine free: dumbbells on your knees' },
  calf_press_straight: { name: 'Straight-knee calf press (on the leg press)', defaultWeight: '40kg', notes: 'ACHILLES: 3s up, 3s down. Knees straight, not locked. Keep the safety stops in', swap: 'Standing calf raise on a step' },
  hip_abduction:       { name: 'Hip abduction with mini band (each side)', defaultWeight: '', noWeight: true, notes: 'Lying on your side, band above the knees, toes slightly down', swap: 'Band side walks' },
  hip_flexion_band:    { name: 'Lying band march (each side)', defaultWeight: '', noWeight: true, notes: 'PSOAS: on your back, mini band around the feet, pull one knee to 90°. Skip it if back or leg complains' },
  tibialis_raise:      { name: 'Tibialis raises', defaultWeight: '', noWeight: true, notes: 'Back against a wall, no added weight' },
  // Back muscles and core
  reverse_back_ext: { name: 'Reverse back extension on a bench', defaultWeight: '', noWeight: true, notes: 'Your most important back exercise. Face down on a flat bench, hips at the edge, arms around the bench. Lift to hip height, HOLD 5s, lower in 3s, never higher than your back. Weeks 1-4: one leg at a time. Show it to your physio first', swap: 'Bird-dogs with 10s holds' },
  side_plank:       { name: 'Side plank (each side)', defaultWeight: '', noWeight: true, notes: 'On the forearm, not the hand. Easier: knees down' },
  // Not in the week now, kept with your weights and notes (see OLDER)
  cable_row_postural:  { name: 'Cable row (postural)', defaultWeight: '14kg', notes: 'Elbows 30-45°, squeeze 1s. Swap for the seated row' },
  single_arm_pulldown: { name: 'Single-arm cable pulldown', defaultWeight: '14kg', notes: 'Swap for the lat pulldown or straight-arm pulldown' },
  cable_kickback:      { name: 'Cable tricep kickback (single-arm)', defaultWeight: '5kg', notes: 'Swap for the pressdown, very elbow-friendly' },
  cable_pull_through:  { name: 'Cable pull-through', defaultWeight: '20kg', notes: 'Swap for the hip thrust when the bench is taken. Hip hinge, flat back' },
  glute_bridge:        { name: 'Glute bridge (bodyweight)', defaultWeight: '', noWeight: true, notes: 'Now in the warm-up on leg days' },
  pallof_press:        { name: 'Pallof press (core)', defaultWeight: '14kg', notes: 'Now on Tuesday evening with the long band' },
  bird_dogs:           { name: 'Bird-dogs (core)', defaultWeight: '', noWeight: true, notes: 'Now on Tuesday evening, on fists' },
};

// range and left: reps, and how many more you could still do when you stop
// four: a fourth set in the Build phase · heavy: range from week 5 · pair: superset with the next one
const ex = (id, sets, range, left, extra) => ({
  id, sets, range, left, reps: parseInt(range), hasWeight: !EX[id].noWeight, ...EX[id], ...extra,
});

const UPPER_A = [
  ex('machine_bench', 3, '8-12', '2', { four: true }),
  ex('lat_pulldown', 3, '8-12', '2', { four: true }),
  ex('cable_fly_low', 3, '12-15', '2', { pair: true }),
  ex('seated_cable_row', 3, '10-12', '2'),
  ex('cable_lat_raise', 3, '12-20', '1-2'),
  ex('triceps_pressdown', 3, '10-15', '2', { pair: true }),
  ex('bayesian_curl', 3, '10-15', '2'),
];

const LOWER_A = [
  ex('hip_thrust', 3, '8-12', '2-3'),
  ex('leg_press', 3, '10-15', '3', { tip: 'feet mid-high' }),
  ex('seated_leg_curl', 3, '10-12', '2'),
  ex('reverse_back_ext', 3, '8', '3', { tip: '5s hold each' }),
  ex('hip_abduction', 2, '15-20', '2', { pair: true }),
  ex('seated_calf', 3, '12-15', '2'),
  ex('tibialis_raise', 2, '15-20', '2'),
  ex('side_plank', 3, '20-40s hold', null, { reps: 1 }),
];

const UPPER_B = [
  ex('seated_cable_row', 3, '8-12', '2', { four: true }),
  ex('cable_chest_press', 3, '10-12', '2'),
  ex('straight_arm_pulldown', 2, '12-15', '2', { pair: true }),
  ex('reverse_cable_fly', 3, '12-20', '2'),
  ex('cable_lat_raise', 3, '12-20', '1-2'),
  ex('cable_curls', 3, '10-15', '2', { four: true, pair: true }),
  ex('triceps_pressdown', 3, '10-15', '2', { four: true }),
];

const LOWER_B = [
  ex('leg_press_low', 3, '8-12', '2-3'),
  ex('reverse_back_ext', 3, '8', '3', { tip: '5s hold each' }),
  ex('seated_leg_ext', 3, '12-15', '1-2', { heavy: '8-10 heavier' }),
  ex('leg_curl_heavy', 3, '10-12', '2', { heavy: '8-10 heavier' }),
  ex('calf_press_straight', 3, '8-12', '2', { heavy: '8-10 heavier' }),
  ex('hip_flexion_band', 2, '10-12', '3'),
  ex('cable_curls_hammer', 2, '12-15', '2', { pair: true }),
  ex('triceps_pressdown', 2, '12-15', '2', { pair: true, tip: 'light' }),
  ex('cable_lat_raise', 2, '12-15', '2', { tip: 'light' }),
];

export const GYM_DAYS = [
  { id: 'sat', weekday: 6, label: 'Saturday — UPPER A',  minutes: 85, warmup: 'upper', elbow: true,  tags: ['Chest', 'Back', 'Arms'], exercises: UPPER_A },
  { id: 'sun', weekday: 0, label: 'Sunday — LOWER A',    minutes: 75, warmup: 'lower', elbow: false, tags: ['Glutes', 'Hamstrings', 'Back muscles', 'Hands rest'], exercises: LOWER_A },
  { id: 'mon', weekday: 1, label: 'Monday — UPPER B',    minutes: 85, warmup: 'upper', elbow: true,  tags: ['Back', 'Shoulders', 'Arms'], exercises: UPPER_B },
  { id: 'wed', weekday: 3, label: 'Wednesday — LOWER B', minutes: 85, warmup: 'lower', elbow: true,  tags: ['Quads', 'Back muscles', 'Light arms'], exercises: LOWER_B },
];

// Swaps and exercises from earlier versions. Their saved weights and notes stay visible in the app.
export const OLDER = [
  ex('cable_row_postural', 3, '12-15', '2'),
  ex('single_arm_pulldown', 3, '10-12', '2'),
  ex('cable_kickback', 2, '12-15', '2'),
  ex('cable_pull_through', 3, '12-15', '2'),
  ex('glute_bridge', 2, '12-15', '3'),
  ex('pallof_press', 2, '10-12', '3'),
  ex('bird_dogs', 2, '6-8', '3'),
];

// ── Elbow and neck block: Saturday, Monday, Wednesday, 12-15 min ────────────
// The doctor's note of 17 December. Sets and starting weights are a suggestion for the physio.
export const ELBOW_PHASES = [
  { phase: 1, name: 'Holds',         dates: '2–15 January' },
  { phase: 2, name: 'Slow lowering', dates: '16 January – 26 March' },
  { phase: 3, name: 'Full reps',     dates: 'after that, if the physio agrees' },
];

const block = (id, name, dose, notes, defaultWeight) => ({ id, name, dose, notes, defaultWeight, hasWeight: defaultWeight !== undefined });

export function elbowBlock(phase) {
  return [
    [
      block('eb_wrist_ext', 'Wrist extensors, left', '4 holds of 30-45s', 'Forearm on a bench, elbow bent, palm down, wrist straight. About 1 kg or a light band', '1kg'),
      block('eb_wrist_ext', 'Wrist extensors, left', '3×5, lowering for 10-15s', 'The right hand lifts it back up, the left never lifts. 1-2 kg. Add 0.5 kg after two sessions in a row at 2/10 or less', '1kg'),
      block('eb_wrist_ext', 'Wrist extensors, left', '3×12-15, later 8-10 · 3s up, 3s down', 'Slow full reps. Pain decides the weight', '1kg'),
    ][phase - 1],
    [
      block('eb_supination', 'Supination, left', '3 holds of 30s', 'Hold a hammer or a light dumbbell by one end, thumb up', '1kg'),
      block('eb_supination', 'Supination, left', '2×5, turning for 10-15s', 'Start thumb up, turn slowly to palm down, bring it back with the right hand', '1kg'),
      block('eb_supination', 'Supination, left', '2×12, slow', 'Slow full reps in both directions', '1kg'),
    ][phase - 1],
    block('eb_neck_nods', 'Chin nods, lying down', '2×8, hold 8-10s', 'Small nod, head stays on the floor. Do them between the elbow sets'),
    block('eb_neck_holds', 'Neck holds in four directions', '2×10s each', 'Hand against your head, a third of your strength, no movement'),
    block('eb_y_raise', 'Y raise', '2×10-12', 'LOWER TRAPEZIUS. Chest on an incline bench, thumbs up. No weight, later 1-2 kg', '0kg'),
    block('eb_wall_slide', 'Wall slide with a push', '2×10-12', 'SERRATUS. Forearms on the wall, slide up, push the wall away at the end'),
    block('eb_ball_circles', 'Ball circles on the wall, left', '1 min', 'CONTROL. Ball under your fist, slow small circles'),
    block('eb_neck_return', 'Head turns, eyes closed', '5 each side', 'CONTROL. Turn your head, then come back to exactly the middle'),
  ];
}

// Two gym days of 45 minutes, for weeks that fall apart
export const SHORT_VERSION = 'Leg press, dumbbell bench press, seated row, hip thrust, lateral raise, curl + pressdown. Two sets each, then the elbow and neck block.';
