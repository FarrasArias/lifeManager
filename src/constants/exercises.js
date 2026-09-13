// ── Warm-up (every session, ~10 min) ────────────────────────────────────────
export const WARMUP = [
  { id: 'wu_bike',         name: 'Recumbent bike easy pedal',  sets: 1, reps: 1,  defaultWeight: '',           hasWeight: false, notes: '5 min, RPE 3-4' },
  { id: 'wu_face_pulls',   name: 'Band face pulls',            sets: 2, reps: 12, defaultWeight: 'light band', hasWeight: false, notes: 'Squeeze rear delts, no momentum' },
  { id: 'wu_scap_pushups', name: 'Scap push-ups',              sets: 1, reps: 10, defaultWeight: '',           hasWeight: false, notes: 'Slow protraction, activate serratus' },
  { id: 'wu_cat_cow',      name: 'Cat-cow',                    sets: 1, reps: 10, defaultWeight: '',           hasWeight: false, notes: 'Move with breath, mobilize spine' },
  { id: 'wu_dead_bugs',    name: 'Dead bugs (unloaded)',       sets: 1, reps: 8,  defaultWeight: '',           hasWeight: false, notes: 'Activate deep core before lifting' },
  { id: 'wu_chin_tucks',   name: 'Chin tucks',                 sets: 1, reps: 10, defaultWeight: '',           hasWeight: false, notes: 'Hold 5s each. Also do 3-5 between EVERY set' },
  { id: 'wu_radial_glide', name: 'Radial nerve glide (left)',  sets: 1, reps: 8,  defaultWeight: '',           hasWeight: false, notes: 'Gentle oscillations only. Stop if pain increases' },
  { id: 'wu_ulnar_glide',  name: 'Ulnar nerve glide (left)',   sets: 1, reps: 8,  defaultWeight: '',           hasWeight: false, notes: 'Gentle oscillations only. Stop if pain increases' },
];

// ── Hypertrophy-safe rep ranges ─────────────────────────────────────────────
// Compounds:  10-12 reps, RIR 2-3  → safe strength + hypertrophy
// Secondary:  10-12 reps, RIR 1-2  → moderate intensity
// Isolation:  12-15 reps, RIR 0-1  → push harder, joint-safe
// Rehab/Core: controlled reps, focus on quality not load
//
// CERVICAL RULE: Chin tucked on every exercise. Never let head jut forward.
// LEFT ARM RULE: Stop if cold/tingly. Log which exercises trigger it.
//
// ── ID SYSTEM ───────────────────────────────────────────────────────────────
// Each exercise has a canonical id (e.g. 'cable_chest_press').
// When the same exercise appears on multiple days, it shares the SAME id,
// so weight/reps/sets progress syncs between days automatically.
//
// Exercises marked "← SHARED: Day X" appear on another day too.
// To swap an exercise: comment it out and uncomment the ALT below it.
// The id determines which saved progress data is used — changing the id
// starts with fresh default values.

export const DAY1 = [
  { id: 'cable_chest_press',  name: 'Cable chest press (neutral grip)',  sets: 3, reps: 10, defaultWeight: '18kg', hasWeight: true,  notes: 'Staggered stance, don\'t lock elbows. CERVICAL: chin tucked',                   guide: '10-12 reps · RIR 2-3' },  // ← SHARED: Day 4
  // ALT: { id: 'smith_incline_press', name: 'Smith incline press (low angle)', sets: 3, reps: 10, defaultWeight: '20kg', hasWeight: true, notes: '15-20° incline, no lockout, spine neutral', guide: '10-12 reps · RIR 2-3' },
  { id: 'machine_bench',      name: 'Machine/DB bench press (neutral)',  sets: 3, reps: 10, defaultWeight: '20lb', hasWeight: true,  notes: 'ELBOW: stop 10° before lockout. LEFT ARM: reduce weight if tingling',           guide: '10-12 reps · RIR 2' },
  // ALT: { id: 'db_floor_press', name: 'DB floor press (neutral grip)', sets: 3, reps: 10, defaultWeight: '20lb', hasWeight: true, notes: 'Limited ROM = elbow-safe. Good left arm option', guide: '10-12 reps · RIR 2' },
  { id: 'cable_fly_low',      name: 'Cable fly (low-to-mid)',            sets: 3, reps: 12, defaultWeight: '14kg', hasWeight: true,  notes: 'Constant tension, 2s eccentric, squeeze',                                      guide: '12-15 reps · RIR 1' },
  // ALT: { id: 'pec_deck', name: 'Pec deck machine', sets: 3, reps: 12, defaultWeight: '30kg', hasWeight: true, notes: 'Fixed path, safe for spine. Good alternative if cables busy', guide: '12-15 reps · RIR 1' },
  { id: 'cable_lat_raise',    name: 'Cable lateral raise',               sets: 3, reps: 12, defaultWeight: '5kg',  hasWeight: true,  notes: 'Lead with pinky, no momentum, LIGHT. LEFT ARM: monitor',                        guide: '12-15 reps · RIR 1' },  // ← SHARED: Day 4
  // ALT: { id: 'db_lat_raise', name: 'DB lateral raise', sets: 3, reps: 12, defaultWeight: '5kg', hasWeight: true, notes: 'Same cues, DBs instead of cable', guide: '12-15 reps · RIR 1' },
  { id: 'cable_row_postural', name: 'Cable row (postural)',              sets: 3, reps: 12, defaultWeight: '14kg', hasWeight: true,  notes: 'Postural correction — elbows 30-45°, squeeze 1s. Supports cervical health',    guide: '12-15 reps · RIR 2' },
  { id: 'triceps_pressdown',  name: 'Triceps rope pressdown',            sets: 3, reps: 12, defaultWeight: '14kg', hasWeight: true,  notes: 'ELBOW: NO full lockout. LEFT ARM: skip or right-only if cold/tingly',           guide: '12-15 reps · RIR 1' },  // ← SHARED: Day 1 + Day 4
  // ALT: { id: 'triceps_overhead', name: 'Overhead cable triceps ext', sets: 3, reps: 12, defaultWeight: '14kg', hasWeight: true, notes: 'Long head emphasis. Be careful with shoulder position', guide: '12-15 reps · RIR 1' },
  { id: 'bayesian_curl',      name: 'Bayesian cable curl (single-arm, neutral)', sets: 3, reps: 12, defaultWeight: '7kg', hasWeight: true, notes: 'Face AWAY from low cable. Thumb-up grip. Stop at 160-170° extension — don\'t fully straighten. Left arm: match or reduce weight vs right', guide: '12-15 reps · RIR 1 · ⬆ ADD WEEK 2' },
  // ALT: { id: 'incline_db_curl', name: 'Incline DB curl (15-30°)', sets: 3, reps: 10, defaultWeight: '8kg', hasWeight: true, notes: 'Long head stretch. Only if shoulder handles arm-behind position', guide: '10-12 reps · RIR 1' },
  { id: 'pallof_press',       name: 'Pallof press (core)',               sets: 2, reps: 10, defaultWeight: '14kg', hasWeight: true,  notes: 'Anti-rotation — brace transverse abs, slow and controlled',                     guide: '10-12 reps · controlled' },  // ← SHARED: Day 4
];

export const DAY2 = [
  { id: 'leg_press',       name: 'Leg press',                    sets: 3, reps: 10, defaultWeight: '45kg', hasWeight: true,  notes: 'Feet mid-high. SPINE: never let lower back round off pad. Don\'t lock knees',  guide: '10-12 reps · RIR 2-3' },
  // ALT: { id: 'hack_squat', name: 'Hack squat machine', sets: 3, reps: 10, defaultWeight: '20kg', hasWeight: true, notes: 'Back flat against pad. Good quad emphasis', guide: '10-12 reps · RIR 2-3' },
  { id: 'seated_leg_curl', name: 'Seated leg curl',              sets: 3, reps: 10, defaultWeight: '27kg', hasWeight: true,  notes: '3s eccentric (slow down), hamstring control',                                  guide: '10-12 reps · RIR 1-2' },
  { id: 'seated_leg_ext',  name: 'Seated leg extension',         sets: 3, reps: 10, defaultWeight: '20kg', hasWeight: true,  notes: 'Stop 10° before full lockout, controlled — no snapping',                       guide: '10-12 reps · RIR 1-2' },
  { id: 'hip_thrust',      name: 'Hip thrust (bench + DB)',      sets: 3, reps: 10, defaultWeight: '50lb', hasWeight: true,  notes: 'BEST exercise: glutes, NO spinal compression. Full squeeze, 1s hold',          guide: '10-12 reps · RIR 2' },
  // ALT: { id: 'cable_pull_through', name: 'Cable pull-through', sets: 3, reps: 12, defaultWeight: '20kg', hasWeight: true, notes: 'Hip hinge, glute focus, spine-neutral', guide: '12-15 reps · RIR 1-2' },
  { id: 'seated_calf',     name: 'Seated calf raise',            sets: 3, reps: 12, defaultWeight: '40kg', hasWeight: true,  notes: 'Seated = spine safe, 2s hold at top',                                          guide: '12-15 reps · RIR 1' },
  { id: 'tibialis_raise',  name: 'Tibialis raises',              sets: 2, reps: 15, defaultWeight: '',     hasWeight: false, notes: 'REHAB: foot/ankle stability, no added weight',                                 guide: '15-20 reps · bodyweight' },
  { id: 'glute_bridge',    name: 'Glute bridge (bodyweight)',    sets: 2, reps: 12, defaultWeight: '',     hasWeight: false, notes: 'REHAB: glute activation, hold 2s at top',                                      guide: '12-15 reps · controlled' },
];

export const DAY3 = [
  { id: 'seated_cable_row',     name: 'Seated cable row (neutral grip)',   sets: 3, reps: 10, defaultWeight: '30kg', hasWeight: true,  notes: 'Chest up, NO jerking. CERVICAL: neutral neck, no forward head',                guide: '10-12 reps · RIR 2-3' },  // ← SHARED: Day 4
  { id: 'lat_pulldown',         name: 'Lat pulldown (neutral grip)',       sets: 3, reps: 10, defaultWeight: '30kg', hasWeight: true,  notes: 'Drive elbows to hips. CERVICAL: chin tucked, don\'t let head jut forward',     guide: '10-12 reps · RIR 2' },
  // ALT: { id: 'assisted_pullup', name: 'Assisted pull-up (neutral grip)', sets: 3, reps: 8, defaultWeight: '-20kg', hasWeight: true, notes: 'Build toward bodyweight over months', guide: '8-10 reps · RIR 2' },
  { id: 'single_arm_pulldown',  name: 'Single-arm cable pulldown',        sets: 3, reps: 10, defaultWeight: '14kg', hasWeight: true,  notes: 'Strict form, feel the lat. Do right first, match/reduce left',                 guide: '10-12 reps · RIR 1-2' },
  { id: 'straight_arm_pulldown', name: 'Straight-arm pulldown',           sets: 3, reps: 12, defaultWeight: '14kg', hasWeight: true,  notes: 'Slight forward lean, long arc, squeeze at bottom',                             guide: '12-15 reps · RIR 1' },
  { id: 'reverse_cable_fly',    name: 'Reverse cable fly',                sets: 3, reps: 12, defaultWeight: '5kg',  hasWeight: true,  notes: 'POSTURAL: rear delt focus, light. Critical for cervical health',               guide: '12-15 reps · RIR 1' },  // ← SHARED: Day 4
  { id: 'cable_curls',          name: 'Cable curls (single-arm)',          sets: 3, reps: 12, defaultWeight: '14kg', hasWeight: true,  notes: 'Single-arm: do right first, match/reduce left. ELBOW: stop at ~160-170° extension. Short-head emphasis (complements Bayesian curl on Day 1)', guide: '12-15 reps · RIR 1' },
  // ALT: { id: 'db_hammer_curls', name: 'DB hammer curls', sets: 3, reps: 12, defaultWeight: '10kg', hasWeight: true, notes: 'Neutral grip = less nerve stress on left arm', guide: '12-15 reps · RIR 1' },
  { id: 'cable_kickback',       name: 'Cable tricep kickback (single-arm)', sets: 2, reps: 12, defaultWeight: '5kg', hasWeight: true, notes: 'Hinge forward, upper arm locked by side. Extend without full lockout. Very elbow-friendly. Do right first, match/reduce left', guide: '12-15 reps · RIR 1 · ⬆ ADD WEEK 3' },
  { id: 'bird_dogs',            name: 'Bird-dogs (core)',                 sets: 2, reps: 8,  defaultWeight: '',     hasWeight: false, notes: 'Hold 3s at top, anti-extension (each side)',                                   guide: '8 each · controlled' },
];

export const DAY4 = [
  { id: 'cable_chest_press',  name: 'Cable chest press (neutral grip)',  sets: 3, reps: 10, defaultWeight: '18kg', hasWeight: true,  notes: '2nd weekly chest stimulus. CERVICAL: chin tucked',                             guide: '10-12 reps · RIR 2' },    // ← SHARED: Day 1
  { id: 'seated_cable_row',   name: 'Seated cable row (neutral grip)',   sets: 3, reps: 10, defaultWeight: '30kg', hasWeight: true,  notes: '2nd weekly back stimulus. Upper back + cervical support',                      guide: '10-12 reps · RIR 2' },    // ← SHARED: Day 3
  { id: 'cable_lat_raise',    name: 'Cable lateral raise',               sets: 3, reps: 12, defaultWeight: '5kg',  hasWeight: true,  notes: 'Side delts respond well to higher frequency. LEFT ARM: monitor',               guide: '12-15 reps · RIR 1' },    // ← SHARED: Day 1
  { id: 'reverse_cable_fly',  name: 'Reverse cable fly',                 sets: 3, reps: 12, defaultWeight: '5kg',  hasWeight: true,  notes: 'CRITICAL for cervical health — strengthens lower traps/rhomboids',             guide: '12-15 reps · RIR 1' },    // ← SHARED: Day 3
  { id: 'cable_curls_hammer', name: 'Cable curls (hammer grip)',          sets: 3, reps: 12, defaultWeight: '12kg', hasWeight: true,  notes: 'Neutral grip = less nerve stress. 3rd weekly bicep stimulus',                   guide: '12-15 reps · RIR 1' },
  { id: 'triceps_pressdown',  name: 'Triceps rope pressdown',            sets: 3, reps: 12, defaultWeight: '14kg', hasWeight: true,  notes: '2nd weekly tricep stimulus. Same rules: no full lockout',                       guide: '12-15 reps · RIR 1' },    // ← SHARED: Day 1
  { id: 'pallof_press',       name: 'Pallof press (core)',               sets: 2, reps: 10, defaultWeight: '14kg', hasWeight: true,  notes: 'Anti-rotation, different angle than Day 1',                                    guide: '10-12 reps · controlled' },  // ← SHARED: Day 1
  { id: 'side_plank',         name: 'Side plank (each side)',            sets: 2, reps: 1,  defaultWeight: '',     hasWeight: false, notes: 'Hold 20-30s. Lateral stability, spine-safe, supports scoliosis',               guide: '20-30s hold · each side' },
];

// ── ALTERNATIVE EXERCISES (not currently in rotation) ───────────────────────
// Uncomment any of these and swap into a DAY array above. Each has a unique id.
//
// PUSH alternatives:
// { id: 'db_incline_press', name: 'DB incline press (15°)', sets: 3, reps: 10, defaultWeight: '15kg', hasWeight: true, notes: 'Low incline only — protects cervical', guide: '10-12 reps · RIR 2' },
// { id: 'machine_shoulder_press', name: 'Machine shoulder press', sets: 3, reps: 10, defaultWeight: '20kg', hasWeight: true, notes: 'CERVICAL: only if pain-free. Chin tucked', guide: '10-12 reps · RIR 2-3' },
// { id: 'cable_chest_press_incline', name: 'Cable chest press (incline)', sets: 3, reps: 10, defaultWeight: '14kg', hasWeight: true, notes: 'Upper chest emphasis, cables = constant tension', guide: '10-12 reps · RIR 2' },
//
// PULL alternatives:
// { id: 'chest_supported_row', name: 'Chest-supported DB row', sets: 3, reps: 10, defaultWeight: '12kg', hasWeight: true, notes: 'Spine fully supported. Great for lumbar safety', guide: '10-12 reps · RIR 2' },
// { id: 'face_pulls_cable', name: 'Cable face pulls', sets: 3, reps: 15, defaultWeight: '10kg', hasWeight: true, notes: 'External rotation at top. Cervical health', guide: '15-20 reps · RIR 1' },
//
// LEGS alternatives:
// { id: 'goblet_squat', name: 'Goblet squat', sets: 3, reps: 10, defaultWeight: '16kg', hasWeight: true, notes: 'Only if lumbar is pain-free. Keep torso upright', guide: '10-12 reps · RIR 2-3' },
// { id: 'rdl_db', name: 'DB Romanian deadlift', sets: 3, reps: 10, defaultWeight: '15kg', hasWeight: true, notes: 'ONLY when physio approves. Hip hinge, flat back', guide: '10-12 reps · RIR 2-3' },
// { id: 'bulgarian_split', name: 'Bulgarian split squat', sets: 3, reps: 8, defaultWeight: '10kg', hasWeight: true, notes: 'Unilateral. Hold DBs at sides, not on shoulders', guide: '8-10 reps · RIR 2' },
//
// CORE alternatives:
// { id: 'dead_bug_weighted', name: 'Dead bug (weighted)', sets: 2, reps: 8, defaultWeight: '2kg', hasWeight: true, notes: 'Light DB, anti-extension', guide: '8-10 reps · controlled' },
// { id: 'cable_woodchop', name: 'Cable woodchop', sets: 2, reps: 10, defaultWeight: '10kg', hasWeight: true, notes: 'Rotational control, brace through the move', guide: '10-12 reps · controlled' },

export const GYM_DAYS = [
  { id: 'day1', label: 'Day 1 — PUSH',              tags: ['Chest', 'Shoulders', 'Triceps', 'Biceps'], exercises: DAY1 },
  { id: 'day2', label: 'Day 2 — LEGS',              tags: ['Quads', 'Hamstrings', 'Calves', 'Glutes'], exercises: DAY2 },
  { id: 'day3', label: 'Day 3 — PULL',              tags: ['Back', 'Biceps', 'Rear Delts', 'Triceps'], exercises: DAY3 },
  { id: 'day4', label: 'Day 4 — PUSH/PULL HYBRID',  tags: ['Chest', 'Back', 'Shoulders', 'Arms'],    exercises: DAY4 },
];
