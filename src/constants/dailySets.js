// The daily sets, the evening sessions and the breaks. Ticks are saved by date under these ids
// (physioChecklist), so the ids follow the same rule as in exercises.js: only ever add.

export const MORNING_SET = {
  title: '☀️ Morning set', minutes: 5,
  note: 'Before breakfast. No bending forward yet: your discs hold the most fluid in the first hour or two.',
  items: [
    { id: 'am_tendon_glides', name: 'Tendon glides',           dose: '×10 each hand', how: 'Straight, hook, full fist, tabletop, flat fist. Slow, no squeezing' },
    { id: 'am_median',        name: 'Median nerve slider',     dose: '×10 each arm',  how: 'Arm out to the side. As the elbow straightens and the wrist opens, tilt your head TOWARDS that arm, then reverse. Stop before any tingling' },
    { id: 'am_chin_tucks',    name: 'Chin tucks',              dose: '×8',            how: 'Hold 5s' },
    { id: 'am_blades',        name: 'Shoulder-blade squeezes', dose: '×10',           how: 'Back and slightly down, neck relaxed' },
    { id: 'am_walk',          name: 'Walk around',             dose: '1 min' },
  ],
};

export const EVENING_SET = {
  title: '🌙 Evening set', minutes: 10,
  note: 'About 45 minutes before lights out, screens down. Gentle: a stretch, never pain or tingling.',
  items: [
    { id: 'pm_extensors',   name: 'Forearm extensor stretch', dose: '2×30s left, 1×30s right', how: 'Arm forward, palm down, the other hand bends the wrist down' },
    { id: 'pm_flexors',     name: 'Wrist flexor stretch',     dose: '30s each side',  how: 'Arm forward, palm up, fingers gently back. Never press on the wrist crease' },
    { id: 'pm_neck',        name: 'Neck',                     dose: '30s each side, twice', how: 'Ear towards shoulder, then nose towards armpit. No pulling' },
    { id: 'pm_chest',       name: 'Doorway chest stretch, then hug yourself', dose: '30s each', how: 'The hug opens the shoulder blades' },
    { id: 'pm_leg_sliders', name: 'Leg sliders (sciatic glide)', dose: '×10 a side',  how: 'As your physio showed you' },
    { id: 'pm_open_book',   name: 'Open book',                dose: '×6 a side',      how: 'On your side, knees bent, open the top arm and follow it with your eyes' },
    { id: 'pm_glides',      name: 'Tendon and nerve glides',  dose: '×10',            how: 'Tendon glides and the median slider again, then radial and ulnar glides on the left' },
  ],
};

export const BREAKS = [
  ['A', 'Stand up, walk, refill your water'],
  ['B', '10 calf raises, 8 sit-to-stands without hands, 5 chin tucks'],
  ['C', 'Figure-4 stretch and hamstring on a chair, 20s a side, then 5 tendon glides'],
];

const cardio = { id: 'cardio', name: 'Elliptical', how: '115-135 bpm, able to talk in full sentences. Upright, hands resting, no pulling. A bike or a brisk walk also counts' };

// After the cardio: 12-15 minutes
export const EVENING_SESSIONS = {
  tue: [
    cardio,
    { id: 'tue_knee_hover', name: 'Knee hover on fists',        dose: '3×10-15s', how: 'On hands (fists) and knees, lift the knees 2 cm, back flat' },
    { id: 'tue_pallof',     name: 'Pallof number-drawing',      dose: '2 a side', how: 'Long band or cable at chest height, arms out, draw 0 to 9 without turning' },
    { id: 'tue_side_plank', name: 'Side plank on the forearm',  dose: '2×20-30s a side', how: 'Easier with the knees down' },
    { id: 'tue_bird_dog',   name: 'Bird-dogs on fists',         dose: '2×6 a side', how: 'Hold 8-10s. The hold is what rebuilds the deep back muscle' },
    { id: 'tue_rotation',   name: 'Band high row to external rotation', dose: '2×8', how: 'For the shoulder. Strap on, light band' },
  ],
  fri: [
    cardio,
    { id: 'fri_side_walk',  name: 'Band side walks',            dose: '2×10 a side', how: 'Mini band above the knees, small steps' },
    { id: 'fri_kickback',   name: 'Band kickback on forearms and knees', dose: '2×8 a side', how: 'Heel to hip height, no arching' },
    { id: 'fri_bridge',     name: 'Single-leg bridge',          dose: '2×6-8 a side', how: 'Hips level. Two legs if the back complains' },
    { id: 'fri_balance',    name: 'Single-leg balance reach',   dose: '2×6 a side', how: 'Stand on one leg, reach forward with the other foot' },
  ],
  thu: [
    { id: 'walk', name: 'Walk between classes', dose: '25 min', how: 'Brisk but easy, outside if you can' },
  ],
};
