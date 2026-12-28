// Guards the user's saved data. `npm run deploy` runs these first and stops if one fails.
// If a test here fails, change the code, not the test.
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { beforeEach, mock, test } from 'node:test';
import { createSyncStore, merge } from '../src/hooks/syncStore.js';
import { SAVED_DATA } from '../src/constants/savedKeys.js';
import { buildDay } from '../src/constants/daySchedule.js';
import { EVENING_SESSIONS, EVENING_SET, MORNING_SET } from '../src/constants/dailySets.js';
import { elbowBlock, GYM_DAYS, OLDER, WARMUP } from '../src/constants/exercises.js';
import { ALL_GROCERIES } from '../src/constants/groceries.js';
import { MENU, STANDARD_WEEK } from '../src/constants/menu.js';
import { addDays, PLAN_START } from '../src/constants/plan.js';
import { sundayPrep } from '../src/utils/mealWeek.js';

// ── Ids: weights, notes and ticks are stored under these. Add new ones, never rename or remove ──

const words = (text) => text.trim().split(/\s+/);
const idsOf = (items) => items.map((item) => item.id);
const source = (path) => readFileSync(new URL(`../src/${path}`, import.meta.url), 'utf8');
const missing = (ids, present) => words(ids).filter((id) => !present.includes(id));
const missingFrom = (ids, path) => words(ids).filter((id) => !source(path).includes(`id: '${id}'`));

test('every exercise that ever had saved weights or notes is still in the app', () => {
  const present = idsOf([...WARMUP, ...GYM_DAYS.flatMap((day) => day.exercises), ...OLDER, ...elbowBlock(1)]);
  assert.deepEqual(missing(`
    bayesian_curl bird_dogs cable_chest_press cable_curls cable_curls_hammer cable_fly_low cable_kickback
    cable_lat_raise cable_row_postural glute_bridge hip_thrust lat_pulldown leg_press machine_bench pallof_press
    reverse_cable_fly seated_cable_row seated_calf seated_leg_curl seated_leg_ext side_plank single_arm_pulldown
    straight_arm_pulldown tibialis_raise triceps_pressdown
    wu_bike wu_cat_cow wu_chin_tucks wu_dead_bugs wu_face_pulls wu_radial_glide wu_scap_pushups wu_ulnar_glide
    calf_press_straight cable_pull_through hip_abduction hip_flexion_band leg_curl_heavy leg_press_low reverse_back_ext
    wu_glute_bridge wu_leg_sliders
    eb_ball_circles eb_neck_holds eb_neck_nods eb_neck_return eb_supination eb_wall_slide eb_wrist_ext eb_y_raise
  `, present), []);
});

test('the elbow block keeps the same ids in every phase, so its weights stay when the phase changes', () => {
  assert.deepEqual(idsOf(elbowBlock(2)), idsOf(elbowBlock(1)));
  assert.deepEqual(idsOf(elbowBlock(3)), idsOf(elbowBlock(1)));
});

test('checklists, habits, supplements and groceries keep their ids', () => {
  const year = Array.from({ length: 365 }, (_, i) => buildDay(addDays('2026-12-28', i))).flat();
  assert.deepEqual(missing(`
    wake breakfast class1 class2 class3 snack1 snack2 lunch dinner gym cardio wind meditate sleep
    prep_rice prep_chicken prep_eggs prep_veggies prep_assemble
    am_set psyllium walk meal2 fruit prep prep_beef prep_clean
  `, idsOf([...year, ...sundayPrep(STANDARD_WEEK, PLAN_START)])), []);
  assert.deepEqual(missingFrom('sciatica lowback elbow throat anxiety sleep physio walk psyllium water noscreen', 'sections/PainTracker.jsx'), []);
  assert.deepEqual(missingFrom('ala b12 creat curc k2 mag omega3 preg psyllium vitd whey', 'sections/SupplementTracker.jsx'), []);
  assert.deepEqual(missing(`
    almonds apples avocados bananas bread burger_buns cheese eggs fz_berries fz_straw fz_veggies grapefruit
    ground_meat honey kimchi lemon mackerel milk mixed_nuts oats olive_oil protein_bars rice rotisserie salmon salt
    sesame sesame_oil soy_sauce walnuts whey yogurt
    house_deterg house_kpaper house_laundry house_serum house_shampoo house_soap house_sponge house_tooth house_tp house_trash
    sup_ala sup_b12 sup_creat sup_curc sup_k2 sup_mag sup_omega3 sup_preg sup_vitd sup_whey
    bok_choy broccoli chicken_thighs edamame ginger_garlic miso nori rice_vinegar shrimp sup_psyllium tofu tuna udon
    basil bean_sprouts beef_strips broth cabbage carrots cucumber curry_cubes five_spice fz_beans fz_peas fz_spinach gochujang
    ground_turkey gyoza lemongrass onions peanut_butter ponzu pork_tenderloin rice_noodles soba
  `, idsOf(ALL_GROCERIES.flatMap((section) => section.items))), []);
});

test('the meals keep the ids they are picked under', () => {
  assert.deepEqual(missing(`
    b_oats b_eggs_toast b_rice_bowl b_shake
    l_chicken l_bulgogi l_curry l_basil_turkey l_char_siu l_meatballs l_soba
    d_burger d_salmon d_fried_rice d_udon d_mackerel d_beef_broccoli d_bibimbap d_gyoza d_pho d_tuna_bowl d_prep_chicken
    s_apple s_yogurt s_edamame s_eggs
  `, idsOf(MENU.flatMap((group) => group.options))), []);
});

test('no list uses the same id twice', () => {
  const lists = {
    ...Object.fromEntries(GYM_DAYS.map((day) => [day.id, [...day.exercises, ...(day.elbow ? elbowBlock(1) : [])]])),
    physio: [...MORNING_SET.items, ...EVENING_SET.items],
    groceries: ALL_GROCERIES.flatMap((section) => section.items),
    meals: MENU.flatMap((group) => group.options),
    ...EVENING_SESSIONS,
  };
  for (const [name, items] of Object.entries(lists)) assert.equal(new Set(idsOf(items)).size, items.length, name);
});

test('every name the app saves under is part of the backup', () => {
  assert.deepEqual(missing(`
    gymProgress gymDayChecks physioNotes physioChecklist physioProgram scheduleChecks supplementChecks dailyHabits
    painLog waterTracker groceryChecklist groceryBought mealPicks planSettings intervalPartitions scheduleEvents groceryPlan groceryShowList groceryChecked
  `, Object.keys(SAVED_DATA)), []);
  const files = readdirSync(new URL('../src', import.meta.url), { recursive: true }).filter((name) => /\.jsx?$/.test(name));
  const used = files.flatMap((name) => [...source(name.replaceAll('\\', '/')).matchAll(/use(?:CloudSync|DayChecks)\('(\w+)'/g)].map((m) => m[1]));
  assert.ok(used.length > 10);
  assert.deepEqual(used.filter((key) => !(key in SAVED_DATA)), []);
});

// ── Saving: a small stand-in for the phone's storage and for the cloud ──

const copy = (value) => (value === undefined ? undefined : JSON.parse(JSON.stringify(value)));

function newDevice() {
  const data = new Map();
  return {
    read: (key) => copy(data.get(key)),
    write: (key, value) => data.set(key, copy(value)),
    remove: (key) => data.delete(key),
  };
}

function newCloud(value) {
  const cloud = {
    value, online: true, writes: 0,
    async read() { if (!cloud.online) throw new Error('offline'); return copy(cloud.value); },
    async update(change) {
      if (!cloud.online) throw new Error('offline');
      const next = change(copy(cloud.value));
      cloud.value = copy(next);
      cloud.writes += 1;
      return next;
    },
  };
  return cloud;
}

const open = (storage, initial = {}) => createSyncStore({ key: 'gymProgress', initial, storage });
const weight = (id, kg) => (prev) => ({ ...prev, [id]: { ...prev[id], weight: kg } });

beforeEach(() => {
  mock.method(globalThis, 'setTimeout', () => 0); // the tests call send() themselves
  mock.method(console, 'warn', () => {});
});

test('a weight logged without a signal survives closing the app and reaches the cloud later', async () => {
  const cloud = newCloud({ row: { weight: '30kg' } });
  const phone = newDevice();
  const before = open(phone);
  await before.connect(cloud);
  cloud.online = false;
  before.set(weight('row', '35kg'));
  await before.send();

  const after = open(phone); // the app is opened again
  assert.equal(after.get().row.weight, '35kg');
  cloud.online = true;
  await after.connect(cloud);
  assert.equal(after.get().row.weight, '35kg');
  assert.equal(cloud.value.row.weight, '35kg');
});

test('two devices can change different things and both changes stay', async () => {
  const cloud = newCloud({ row: { weight: '30kg', userNotes: 'seat 4' }, press: { weight: '20kg' } });
  const [phone, laptop] = [open(newDevice()), open(newDevice())];
  await phone.connect(cloud);
  await laptop.connect(cloud);
  phone.set(weight('row', '35kg'));
  laptop.set((prev) => ({ ...prev, row: { ...prev.row, userNotes: 'seat 5' }, press: { weight: '22kg' } }));
  await laptop.send();
  await phone.send();
  assert.deepEqual(cloud.value, { row: { weight: '35kg', userNotes: 'seat 5' }, press: { weight: '22kg' } });
  assert.deepEqual(phone.get(), cloud.value);
});

test('a new or emptied device never overwrites the cloud with its empty copy', async () => {
  const cloud = newCloud({ row: { weight: '30kg' } });
  const fresh = open(newDevice());
  fresh.set(weight('press', '20kg')); // tapped before the cloud copy arrived
  await fresh.connect(cloud);
  assert.deepEqual(cloud.value, { row: { weight: '30kg' }, press: { weight: '20kg' } });
});

test('a deleted note stays deleted, and one added on the other device stays', async () => {
  const cloud = newCloud({ neck: [{ id: 'a', text: 'one' }, { id: 'b', text: 'two' }] });
  const [phone, laptop] = [open(newDevice()), open(newDevice())];
  await phone.connect(cloud);
  await laptop.connect(cloud);
  laptop.set((prev) => ({ neck: [...prev.neck, { id: 'c', text: 'three' }] }));
  await laptop.send();
  phone.set((prev) => ({ neck: prev.neck.filter((note) => note.id !== 'a') }));
  await phone.send();
  assert.deepEqual(cloud.value.neck.map((note) => note.id).sort(), ['b', 'c']);
});

test('a change made while another one is being sent is sent too', async () => {
  const cloud = newCloud({});
  const phone = open(newDevice());
  await phone.connect(cloud);
  phone.set(weight('row', '30kg'));
  const sending = phone.send();
  phone.set(weight('press', '20kg'));
  await sending;
  await phone.send();
  assert.deepEqual(cloud.value, { row: { weight: '30kg' }, press: { weight: '20kg' } });
});

test('an old cloud copy that arrives late cannot replace a newer change', async () => {
  const cloud = newCloud({ row: { weight: '30kg' } });
  const phone = open(newDevice());
  await phone.connect(cloud);
  let arrive;
  const slow = { ...cloud, read: () => new Promise((resolve) => { arrive = () => resolve({ row: { weight: '30kg' } }); }), update: cloud.update };
  const reading = phone.connect(slow);
  phone.set(weight('row', '35kg'));
  await phone.send();
  arrive();
  await reading;
  assert.equal(phone.get().row.weight, '35kg');
});

test('opening the app writes nothing to the cloud', async () => {
  const cloud = newCloud({ row: { weight: '30kg' } });
  await open(newDevice()).connect(cloud);
  assert.equal(cloud.writes, 0);
});

test('days in the pain log merge by date', () => {
  const day = (date, scores) => ({ date, scores });
  const base = [day('2027-01-01', { elbow: 2 })];
  const merged = merge(base, [day('2027-01-02', { elbow: 3 }), ...base], [day('2027-01-01', { elbow: 2, sleep: 4 })]);
  assert.deepEqual(merged.toSorted((a, b) => a.date.localeCompare(b.date)), [day('2027-01-01', { elbow: 2, sleep: 4 }), day('2027-01-02', { elbow: 3 })]);
});
