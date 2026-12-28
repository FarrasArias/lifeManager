// The meals to pick from each week. Meals in one group have about the same calories, so any mix
// adds up to the day in plan.js: `full` portions for 2,750 kcal, `small` ones for the cut (2,100).
// tests/menu.test.js checks that for every combination.

// kcal and protein: per 100 g or ml, or per piece where there is a `piece`
// item: its line in groceries.js · buy: what to buy for one gram, ml or piece on the plate
// Numbers: Canadian Nutrient File. Whey, tofu, udon, gyoza, curry and ponzu: product labels.
export const FOODS = {
  // Rice, noodles, bread
  rice:       { name: 'cooked rice', kcal: 130, protein: 2.4, item: 'rice', buy: 0.37 },
  oats:       { name: 'oats', kcal: 388, protein: 13.3, item: 'oats' },
  soba:       { name: 'soba, dry weight', kcal: 336, protein: 14.4, item: 'soba' },
  noodles:    { name: 'rice noodles, dry weight', kcal: 364, protein: 6, item: 'rice_noodles' },
  udon:       { piece: ['pack of udon', 'packs of udon'], kcal: 313, protein: 7.5, item: 'udon' },
  toast:      { piece: ['slice of whole wheat toast', 'slices of whole wheat toast'], kcal: 110, protein: 4.6, item: 'bread' },
  bun:        { piece: ['whole wheat bun', 'whole wheat buns'], kcal: 160, protein: 5.2, item: 'burger_buns' },

  // Meat, fish, eggs, soy
  chicken:    { name: 'cooked chicken thigh', kcal: 179, protein: 24.8, item: 'chicken_thighs', buy: 1.33 },
  rotisserie: { name: 'rotisserie chicken, no skin', kcal: 196, protein: 24.1, item: 'rotisserie' },
  beef:       { name: 'cooked extra lean ground beef', kcal: 222, protein: 30.7, item: 'ground_meat', buy: 1.35 },
  sirloin:    { name: 'cooked beef strips', kcal: 172, protein: 29, item: 'beef_strips', buy: 1.3 },
  turkey:     { name: 'cooked extra lean ground turkey', kcal: 196, protein: 27.6, item: 'ground_turkey', buy: 1.35 },
  patty:      { piece: ['patty of extra lean ground turkey, 113 g raw', 'patties of extra lean ground turkey, 113 g raw each'], kcal: 165, protein: 21.4, item: 'ground_turkey', buy: 113 },
  pork:       { name: 'cooked pork tenderloin', kcal: 144, protein: 28.4, item: 'pork_tenderloin', buy: 1.3 },
  salmon:     { piece: ['salmon fillet, about 160 g raw', 'salmon fillets'], kcal: 288, protein: 31, item: 'salmon' },
  mackerel:   { piece: ['mackerel fillet, about 150 g raw', 'mackerel fillets'], kcal: 314, protein: 28.6, item: 'mackerel' },
  shrimp:     { name: 'cooked shrimp', kcal: 119, protein: 22.8, item: 'shrimp', buy: 1.25 },
  tuna:       { piece: ['can of tuna in water, drained', 'cans of tuna in water, drained'], kcal: 139, protein: 30.6, item: 'tuna' },
  gyoza:      { piece: ['gyoza', 'gyoza'], kcal: 38, protein: 2, item: 'gyoza' },
  tofu:       { name: 'extra firm tofu', kcal: 153, protein: 16.5, item: 'tofu' },
  edamame:    { name: 'shelled edamame', kcal: 122, protein: 10.9, item: 'edamame' },
  egg:        { piece: ['egg', 'eggs'], kcal: 72, protein: 5.9, item: 'eggs' },

  // Dairy and the shake
  yogurt:     { name: 'Greek yogurt, 2%', kcal: 69, protein: 9.7, item: 'yogurt' },
  yogurt0:    { name: 'fat-free Greek yogurt', kcal: 58, protein: 10.5, item: 'yogurt' },
  milk:       { name: 'whole milk', liquid: true, kcal: 63, protein: 3.2, item: 'milk' },
  milk1:      { name: '1% milk', liquid: true, kcal: 43, protein: 3.5, item: 'milk' },
  whey:       { piece: ['scoop of whey isolate', 'scoops of whey isolate'], kcal: 113, protein: 25, item: 'whey', buy: 30 },
  creatine:   { name: 'creatine', kcal: 0, protein: 0, item: 'sup_creat' },

  // Fruit and vegetables
  berries:    { name: 'frozen mixed berries', kcal: 43, protein: 0.4, item: 'fz_berries' },
  banana:     { piece: ['banana', 'bananas'], kcal: 105, protein: 1.3, item: 'bananas' },
  apple:      { piece: ['apple', 'apples'], kcal: 95, protein: 0.5, item: 'apples' },
  mandarin:   { piece: ['mandarin', 'mandarins'], kcal: 47, protein: 0.7, item: 'grapefruit' },
  avocado:    { piece: ['avocado', 'avocados'], kcal: 232, protein: 2.9, item: 'avocados' },
  broccoli:   { name: 'broccoli', kcal: 28, protein: 3.1, item: 'broccoli', buy: 1.1 },
  bokChoy:    { name: 'bok choy', kcal: 11, protein: 1.6, item: 'bok_choy', buy: 1.3 },
  stirFry:    { name: 'frozen stir-fry vegetables', kcal: 39, protein: 2, item: 'fz_veggies' },
  spinach:    { name: 'frozen spinach', kcal: 29, protein: 3.6, item: 'fz_spinach' },
  beans:      { name: 'frozen green beans', kcal: 39, protein: 1.8, item: 'fz_beans' },
  peas:       { name: 'frozen peas', kcal: 78, protein: 5.2, item: 'fz_peas' },
  carrot:     { name: 'carrot', kcal: 41, protein: 0.9, item: 'carrots' },
  onion:      { name: 'onion', kcal: 40, protein: 1.1, item: 'onions' },
  cabbage:    { name: 'shredded cabbage', kcal: 25, protein: 1.3, item: 'cabbage' },
  sprouts:    { name: 'bean sprouts', kcal: 30, protein: 3, item: 'bean_sprouts' },
  cucumber:   { name: 'cucumber', kcal: 16, protein: 0.7, item: 'cucumber' },
  kimchi:     { name: 'kimchi', kcal: 15, protein: 1.1, item: 'kimchi' },

  // Nuts, oils, sauces
  walnuts:    { name: 'walnuts', kcal: 655, protein: 15.2, item: 'walnuts' },
  almonds:    { name: 'almonds', kcal: 579, protein: 21.2, item: 'almonds' },
  sesame:     { name: 'sesame seeds', kcal: 565, protein: 17, item: 'sesame' },
  peanut:     { piece: ['tbsp peanut butter', 'tbsp peanut butter'], kcal: 94, protein: 3.8, item: 'peanut_butter', buy: 16 },
  oil:        { piece: ['tsp olive oil', 'tsp olive oil'], kcal: 40, protein: 0, item: 'olive_oil', buy: 5 },
  sesameOil:  { piece: ['tsp sesame oil', 'tsp sesame oil'], kcal: 40, protein: 0, item: 'sesame_oil', buy: 5 },
  honey:      { piece: ['tsp honey', 'tsp honey'], kcal: 21, protein: 0, item: 'honey', buy: 7 },
  soy:        { piece: ['tbsp low-sodium soy sauce', 'tbsp low-sodium soy sauce'], kcal: 9, protein: 1.4, item: 'soy_sauce', buy: 15 },
  soyTsp:     { piece: ['tsp low-sodium soy sauce', 'tsp low-sodium soy sauce'], kcal: 3, protein: 0.5, item: 'soy_sauce', buy: 5 },
  miso:       { piece: ['tbsp miso', 'tbsp miso'], kcal: 34, protein: 2, item: 'miso', buy: 17 },
  ponzu:      { piece: ['tsp ponzu', 'tsp ponzu'], kcal: 3, protein: 0.2, item: 'ponzu', buy: 5 },
  gochujang:  { piece: ['tsp gochujang', 'tsp gochujang'], kcal: 16, protein: 0.3, item: 'gochujang', buy: 8 },
  curry:      { piece: ['mild curry cube', 'mild curry cubes'], kcal: 90, protein: 1, item: 'curry_cubes' },
  broth:      { name: 'chicken broth, no salt added', liquid: true, kcal: 5, protein: 0.8, item: 'broth' },
  nori:       { piece: ['sheet of nori', 'sheets of nori'], kcal: 7, protein: 1.1, item: 'nori' },
};

// ── Every day, whatever is picked ───────────────────────────────────────────

// The user's own shake: one scoop, half a cup of berries, one cup of milk, 5 g creatine, half a spoon of honey
export const SHAKE = {
  name: 'Your shake',
  full:  { whey: 1, berries: 75, milk: 250, creatine: 5, honey: 1 },
  small: { whey: 1, berries: 75, milk1: 250, creatine: 5, honey: 1 },
};
export const WITH_SHAKE = { full: { banana: 1 }, small: {} };                      // after training
export const THURSDAY_LATE = { full: { yogurt: 150 }, small: { yogurt0: 150 } };   // instead of the banana
export const PSYLLIUM = { kcal: 15, protein: 0 };

// ── The menu ────────────────────────────────────────────────────────────────
// The picks are saved under these ids (mealPicks): add new ones, never rename or remove
// also: seasonings for the grocery list, by grocery id · best: the days that suit it, see mealWeek.js

const WEEKDAYS = [1, 2, 3, 4, 5];
const WEEKEND = [6, 0];

const breakfasts = [
  {
    id: 'b_oats', name: 'Overnight oats', time: '3 min', best: WEEKDAYS,
    full:  { oats: 70, yogurt: 200, milk: 150, berries: 150, walnuts: 15, honey: 1 },
    small: { oats: 50, yogurt0: 200, milk1: 100, berries: 150, honey: 1 },
    how: 'Mix everything in a jar the night before. The berries can go in frozen.',
  },
  {
    id: 'b_eggs_toast', name: 'Eggs on toast', time: '8 min', best: WEEKEND,
    full:  { egg: 3, toast: 2, avocado: 1 / 3, yogurt: 100, apple: 1 },
    small: { egg: 2, toast: 1, yogurt0: 150, apple: 1 },
    how: 'Eggs any way you like, with little or no oil. Yogurt and apple on the side.',
  },
  {
    id: 'b_rice_bowl', name: 'Rice bowl with eggs', time: '5 min', best: WEEKEND, boiledEggs: true,
    full:  { rice: 200, egg: 3, edamame: 100, nori: 1, sesame: 5, soyTsp: 1, mandarin: 1 },
    small: { rice: 120, egg: 2, edamame: 100, nori: 1, soyTsp: 1, mandarin: 1 },
    how: 'Boiled eggs from Sunday on warm rice, with the edamame, nori, sesame and soy sauce. The mandarin after.',
  },
  {
    id: 'b_shake', name: 'Shake to go', time: '3 min', best: WEEKDAYS,
    full:  { milk: 300, whey: 1, oats: 40, banana: 1, berries: 100, peanut: 1 },
    small: { milk1: 300, whey: 1, oats: 30, banana: 0.5, berries: 100 },
    how: 'Blend and drink it on the way.',
    note: 'On top of your daily shake, so that day has two scoops of whey.',
  },
];

// prep: the step for the Sunday prep · fridge: does not freeze
const boxes = [
  {
    id: 'l_chicken', name: 'Chicken and broccoli', time: 'Sunday', sauce: true, main: 'chicken',
    full:  { rice: 250, chicken: 150, broccoli: 150, soy: 1, honey: 1, oil: 1 },
    small: { rice: 150, chicken: 150, broccoli: 200, soy: 1, honey: 1 },
    how: 'Chicken thighs in the sauce: oven tray, 25 min at 200 °C, or air fryer in two rounds of 18 min. Ready at 74 °C inside.',
  },
  {
    id: 'l_bulgogi', name: 'Bulgogi beef', time: 'Sunday', main: 'beef',
    full:  { rice: 250, beef: 140, stirFry: 150, soy: 1, honey: 1 },
    small: { rice: 130, beef: 130, stirFry: 200, soy: 1, honey: 1 },
    also: { ginger_garlic: 1, sesame_oil: 0 },
    how: 'Brown the beef, then garlic, ginger, soy sauce, honey and a few drops of sesame oil. Vegetables in the same pan, 5 min.',
  },
  {
    id: 'l_curry', name: 'Mild turkey curry', time: 'Sunday', main: 'turkey',
    full:  { rice: 230, turkey: 120, curry: 1, carrot: 100, peas: 50, onion: 50 },
    small: { rice: 110, turkey: 120, curry: 1, carrot: 100, peas: 50, onion: 50 },
    how: 'Brown the turkey with the onion, add the carrots and water, 12 min. Curry cubes and peas at the end.',
  },
  {
    id: 'l_basil_turkey', name: 'Thai basil turkey', time: 'Sunday', main: 'turkey',
    full:  { rice: 250, turkey: 130, beans: 150, soy: 1, honey: 1, oil: 1 },
    small: { rice: 150, turkey: 130, beans: 200, soy: 1, honey: 1 },
    also: { ginger_garlic: 1, basil: 1 },
    how: 'Brown the turkey with garlic, add the green beans, soy sauce and honey, 8 min. Basil at the end, no chilli.',
  },
  {
    id: 'l_char_siu', name: 'Char siu pork', time: 'Sunday', main: 'pork',
    full:  { rice: 250, pork: 160, broccoli: 150, soy: 1, honey: 2, oil: 1 },
    small: { rice: 160, pork: 160, broccoli: 200, soy: 1, honey: 2 },
    also: { ginger_garlic: 1, five_spice: 0 },
    how: 'Rub the whole tenderloin with soy sauce, honey, garlic and five-spice. Air fryer at 200 °C, about 20 min, until 71 °C inside. Rest it 5 min, then slice.',
  },
  {
    id: 'l_meatballs', name: 'Teriyaki meatballs', time: 'Sunday', main: 'turkey',
    full:  { rice: 250, turkey: 130, edamame: 50, broccoli: 100, soy: 1, honey: 1 },
    small: { rice: 150, turkey: 130, edamame: 40, broccoli: 150, soy: 1, honey: 1 },
    also: { ginger_garlic: 1 },
    how: 'Mix the turkey with garlic, ginger and scallions and roll it into balls. Air fryer at 190 °C, 12 min, until 74 °C inside. Glaze with soy sauce and honey.',
  },
  {
    id: 'l_soba', name: 'Cold soba and chicken', time: 'Sunday', main: 'chicken', fridge: true,
    full:  { soba: 80, chicken: 150, edamame: 50, cucumber: 80, carrot: 50, sesame: 8, sesameOil: 1, soy: 1 },
    small: { soba: 55, chicken: 150, edamame: 40, cucumber: 100, carrot: 50, sesame: 5, soy: 1 },
    also: { rice_vinegar: 0 },
    how: 'Boil the soba 4–5 min and rinse it cold. Chicken thighs plain in the oven, 25 min at 200 °C, 74 °C inside. Dressing in its own jar: the soy sauce, sesame seeds and sesame oil with a splash of rice vinegar.',
    note: 'No microwave needed. Goes soft after two days and does not freeze, so it is for Monday and Tuesday.',
  },
];

// Slots: weekday and L (weekend lunch) or D (dinner). Thursday and Saturday dinner are not in here.
export const DINNER_SLOTS = ['1D', '2D', '3D', '5D', '6L', '0L', '0D'];

const dinners = [
  {
    id: 'd_burger', name: 'Turkey burger', time: '15 min', best: ['0L', '5D', '6L', '3D'],
    full:  { bun: 1, patty: 2, egg: 1, oil: 1, kimchi: 50, ponzu: 2, stirFry: 200 },
    small: { bun: 1, patty: 1, egg: 1, oil: 1, kimchi: 50, ponzu: 2, stirFry: 250 },
    how: 'A 454 g pack makes 4 patties. Cook what you need and freeze the rest, spare buns too. 74 °C inside. Only a pinch of salt on top: kimchi and ponzu bring plenty. One teaspoon of oil does the egg and the vegetables.',
  },
  {
    id: 'd_salmon', name: 'Salmon with bok choy', time: '15 min', best: ['2D', '1D', '3D'], oilyFish: true,
    full:  { salmon: 1, rice: 200, bokChoy: 200, edamame: 50, oil: 1, soy: 1 },
    small: { salmon: 1, rice: 130, bokChoy: 250, oil: 1, soy: 1 },
    how: 'Air fryer at 200 °C, 8–10 min. Bok choy and edamame in the pan, 4 min. Frozen fish is fine: into the fridge the night before.',
    note: 'Oily fish. This one and the mackerel most weeks.',
  },
  {
    id: 'd_fried_rice', name: 'Egg fried rice with shrimp', time: '12 min', best: ['1D', '3D', '5D'],
    full:  { rice: 220, egg: 2, shrimp: 100, edamame: 50, stirFry: 100, oil: 1, kimchi: 50 },
    small: { rice: 130, egg: 2, shrimp: 100, stirFry: 150, oil: 1, kimchi: 50 },
    also: { ginger_garlic: 1 },
    how: 'Cold rice from Sunday. Eggs first, then shrimp and vegetables, the rice last. Kimchi on the side.',
  },
  {
    id: 'd_udon', name: 'Udon soup with tofu and egg', time: '10 min', best: ['3D', '5D', '1D'],
    full:  { udon: 1, tofu: 150, egg: 1, stirFry: 150, miso: 1 },
    small: { udon: 0.75, tofu: 120, egg: 1, stirFry: 150, miso: 1 },
    how: 'Vegetables and tofu in hot water, 4 min. Udon 2 min, the egg at the end. Stir in the miso off the heat.',
  },
  {
    id: 'd_mackerel', name: 'Mackerel with spinach', time: '15 min', best: ['5D', '3D', '1D'], oilyFish: true,
    full:  { mackerel: 1, rice: 200, spinach: 150, miso: 1, sesame: 5 },
    small: { mackerel: 1, rice: 120, spinach: 200, miso: 1 },
    how: 'Air fryer at 200 °C, 8–10 min. Spinach in the microwave. The miso in a cup of hot water is the soup. For Friday, buy it frozen or freeze it.',
    note: 'Oily fish. This one and the salmon most weeks.',
  },
  {
    id: 'd_beef_broccoli', name: 'Beef and broccoli stir-fry', time: '15 min', best: ['1D', '2D', '3D'],
    full:  { rice: 230, sirloin: 130, broccoli: 250, oil: 2, soy: 1, honey: 1 },
    small: { rice: 140, sirloin: 130, broccoli: 250, oil: 1, soy: 1, honey: 1 },
    also: { ginger_garlic: 1 },
    how: 'Buy the beef already in strips. Hot pan 2 min and take it out. Broccoli 5 min, sauce, then the beef back in.',
  },
  {
    id: 'd_bibimbap', name: 'Bibimbap', time: '12 min', best: ['3D', '1D', '5D'],
    full:  { rice: 220, beef: 90, egg: 1, spinach: 100, carrot: 50, sprouts: 50, kimchi: 50, sesameOil: 1, gochujang: 1 },
    small: { rice: 130, beef: 90, egg: 1, spinach: 150, carrot: 50, sprouts: 50, kimchi: 50, gochujang: 1 },
    also: { ginger_garlic: 1 },
    how: 'Beef with garlic 5 min, vegetables 3 min, fried egg on top. Leave the gochujang out if the reflux wakes up.',
  },
  {
    id: 'd_gyoza', name: 'Gyoza with edamame', time: '12 min', best: ['5D', '3D', '6L'],
    full:  { gyoza: 9, rice: 100, edamame: 100, cabbage: 200, sesameOil: 1, soyTsp: 2 },
    small: { gyoza: 8, rice: 50, edamame: 100, cabbage: 200, soyTsp: 2 },
    how: 'From frozen: 2 min in the pan, a splash of water, lid on for 5 min. Cabbage in the same pan.',
    note: 'The least protein of the dinners and the most processed. Once a week is plenty.',
  },
  {
    id: 'd_pho', name: 'Pho-style chicken soup', time: '10 min', best: ['6L', '1D', '2D'],
    full:  { noodles: 90, rotisserie: 150, broth: 500, bokChoy: 150, sprouts: 80 },
    small: { noodles: 60, rotisserie: 140, broth: 500, bokChoy: 200, sprouts: 80 },
    also: { ginger_garlic: 1, lemon: 0.5 },
    how: 'Hot broth with ginger and scallions, soaked rice noodles, chicken without the skin, bok choy, sprouts and lime.',
  },
  {
    id: 'd_tuna_bowl', name: 'Tuna rice bowl', time: '5 min', best: ['6L', '0L', '5D'],
    full:  { rice: 230, tuna: 1, avocado: 0.5, edamame: 70, cucumber: 100, nori: 1, sesame: 5, soy: 1 },
    small: { rice: 150, tuna: 1, avocado: 1 / 3, edamame: 60, cucumber: 150, nori: 1, soy: 1 },
    how: 'No cooking: warm rice with everything on top.',
  },
  {
    id: 'd_prep_chicken', name: 'Chicken from the prep', time: '5 min', best: ['0D', '1D', '2D'],
    full:  { rice: 220, chicken: 150, broccoli: 200, oil: 1, soy: 1, honey: 1 },
    small: { rice: 140, chicken: 150, broccoli: 250, soy: 1, honey: 1 },
    how: 'One more portion next to the chicken boxes. In a week without them: air fryer, 18 min at 200 °C, 74 °C inside.',
  },
];

const snacks = [
  {
    id: 's_apple', name: 'Apple and almonds',
    full: { apple: 1, almonds: 20 }, small: { apple: 1, almonds: 15 },
    how: 'Fits in the bag.',
  },
  {
    id: 's_yogurt', name: 'Greek yogurt and berries', time: '1 min',
    full: { yogurt: 150, berries: 100, walnuts: 10 }, small: { yogurt0: 200, berries: 150 },
    how: 'Berries on top, they thaw in ten minutes.',
  },
  {
    id: 's_edamame', name: 'Edamame and a mandarin', time: '3 min',
    full: { edamame: 130, mandarin: 1 }, small: { edamame: 110, mandarin: 1 },
    how: 'Microwave the edamame from frozen, 3 min.',
  },
  {
    id: 's_eggs', name: 'Boiled eggs and a mandarin', boiledEggs: true,
    full: { egg: 2, mandarin: 1 }, small: { egg: 2, mandarin: 1 },
    how: 'Boiled on Sunday, they keep a week in the fridge in the shell.',
  },
];

// need: how many fill a week
export const MENU = [
  { id: 'breakfast', name: 'Breakfasts', short: 'Breakfast', need: 7, options: breakfasts },
  { id: 'box', name: 'Lunch boxes', short: 'Boxes', need: 6, options: boxes, intro: 'Two kinds fit in the Sunday prep. Monday to Wednesday from the fridge, two for Thursday and one for Friday from the freezer.' },
  { id: 'dinner', name: 'Dinners and weekend lunches', short: 'Dinners', need: 7, options: dinners, intro: 'Five dinners and two weekend lunches. Thursday night is your shake with yogurt, Saturday night is free.' },
  { id: 'snack', name: 'Snacks', short: 'Snacks', need: 7, options: snacks },
];

// A week as the plan had it, plus the burger
export const STANDARD_WEEK = {
  b_oats: 5, b_eggs_toast: 2,
  l_chicken: 3, l_bulgogi: 3,
  d_burger: 1, d_salmon: 1, d_fried_rice: 1, d_udon: 1, d_mackerel: 1, d_tuna_bowl: 1, d_prep_chicken: 1,
  s_apple: 5, s_eggs: 2,
};

// Sauces for the chicken box, a different one every plan week. Amounts per box · also: as above
export const SAUCES = [
  { name: 'Soy-ginger', how: '1 tbsp soy sauce, 1 tsp honey, a splash of rice vinegar, ginger and garlic', also: { ginger_garlic: 1, rice_vinegar: 0 } },
  { name: 'Lemongrass and lime', how: '1 tbsp soy sauce, 1 tsp honey, 1 tsp lemongrass paste, the juice of a third of a lime', also: { lemongrass: 0, lemon: 1 / 3 } },
  { name: 'Miso and honey', how: '2 tsp miso instead of the soy sauce, 1 tsp honey, a little warm water', also: { miso: 0 } },
  { name: 'Ginger and scallion', how: 'Hainanese style: lots of chopped ginger and scallion, 1 tbsp soy sauce, the oil, no honey', also: { ginger_garlic: 1 } },
];
