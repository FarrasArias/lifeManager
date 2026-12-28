// Everything that can be on the grocery list. Marks and ticks are saved under these ids
// (groceryChecklist, groceryBought): add new ones, never rename or remove.
//
// weekly: on the list every time the week's meals need it.
// Everything else lasts for weeks and is taken to be at home until it is marked as run out.
// first: the same, but it was not on the old list, so the first time a meal needs it, it is on the list.
// amount: turns what the week needs into text · usual: what to buy of something that ran out

const up = (n, step) => Math.ceil(n / step - 0.05) * step;
const weight = (step) => (n) => (n > 950 ? `${up(n / 1000, 0.1).toFixed(1).replace('.0', '')} kg` : `${up(n, step)} g`);
const grams = weight(50);
const fewGrams = weight(5);
const ml = (n) => (n > 950 ? `${up(n / 1000, 0.5)} L` : `${up(n, 10)} ml`);
const number = (n) => String(up(n, 1));
const pieces = (one, many = `${one}s`) => (n) => `${number(n)} ${up(n, 1) === 1 ? one : many}`;
const outOf = (size, format) => (n) => format(n / size); // grams to pieces of that size

export const GROCERIES = [
  {
    name: '🥚 Proteins',
    items: [
      { id: 'chicken_thighs', name: 'Chicken thighs, skinless', weekly: true, amount: grams, usual: '1 kg' },
      { id: 'ground_turkey', name: 'Extra lean ground turkey, 454 g packs', weekly: true, amount: outOf(454, pieces('pack')), usual: '1 pack' },
      { id: 'ground_meat', name: 'Extra lean ground beef', weekly: true, amount: grams, usual: '500 g' },
      { id: 'beef_strips', name: 'Beef sirloin, in strips', weekly: true, amount: grams, usual: '200 g' },
      { id: 'pork_tenderloin', name: 'Pork tenderloin', weekly: true, amount: grams, usual: '600 g' },
      { id: 'eggs', name: 'Eggs (large)', weekly: true, amount: number, usual: '18' },
      { id: 'yogurt', name: 'Plain Greek yogurt, 2%', lean: 'Plain Greek yogurt, fat-free', weekly: true, amount: grams, usual: '1 kg' },
      { id: 'salmon', name: 'Salmon fillet, about 160 g', weekly: true, amount: number, usual: '1' },
      { id: 'mackerel', name: 'Mackerel fillet, about 150 g', weekly: true, amount: number, usual: '1' },
      { id: 'tofu', name: 'Extra firm tofu', weekly: true, amount: outOf(350, pieces('block')), usual: '1 block' },
      { id: 'rotisserie', name: 'Rotisserie chicken', weekly: true, amount: outOf(500, number), usual: '1' },
      { id: 'shrimp', name: 'Frozen shrimp, peeled', weekly: true, amount: fewGrams, usual: '1 bag' },
      { id: 'gyoza', name: 'Frozen gyoza', weekly: true, amount: number, usual: '1 bag' },
      { id: 'tuna', name: 'Canned tuna in water', weekly: true, amount: pieces('can'), usual: '3 cans' },
      { id: 'whey', name: 'Whey protein isolate', amount: outOf(30, pieces('scoop')), usual: '1 tub' },
    ],
  },
  {
    name: '🥬 Fruits & vegetables',
    items: [
      { id: 'broccoli', name: 'Broccoli, or pre-cut', weekly: true, amount: grams, usual: '2 heads' },
      { id: 'bok_choy', name: 'Bok choy or other greens', weekly: true, amount: grams, usual: '1 bunch' },
      { id: 'carrots', name: 'Carrots', weekly: true, amount: grams, usual: '1 bag' },
      { id: 'onions', name: 'Onions', weekly: true, amount: outOf(110, number), usual: '2' },
      { id: 'cabbage', name: 'Shredded cabbage', weekly: true, amount: grams, usual: '1 bag' },
      { id: 'cucumber', name: 'Cucumber', weekly: true, amount: outOf(300, number), usual: '1' },
      { id: 'bean_sprouts', name: 'Bean sprouts', weekly: true, amount: grams, usual: '1 bag' },
      { id: 'ginger_garlic', name: 'Ginger, garlic, scallions', weekly: true, amount: () => '1 each', usual: '1 each' },
      { id: 'basil', name: 'Thai basil, or regular', weekly: true, amount: () => '1 bunch', usual: '1 bunch' },
      { id: 'bananas', name: 'Bananas', weekly: true, amount: number, usual: '6' },
      { id: 'apples', name: 'Apples', weekly: true, amount: number, usual: '7' },
      { id: 'grapefruit', name: 'Mandarins or oranges', weekly: true, amount: number, usual: 'a few' },
      { id: 'avocados', name: 'Avocados', weekly: true, amount: number, usual: '2' },
      { id: 'lemon', name: 'Lemon or lime', weekly: true, amount: number, usual: '2' },
      { id: 'fz_berries', name: 'Frozen mixed berries', weekly: true, amount: grams, usual: '1 bag' },
      { id: 'fz_veggies', name: 'Frozen stir-fry veggies', weekly: true, amount: grams, usual: '1 bag' },
      { id: 'edamame', name: 'Frozen edamame, shelled', weekly: true, amount: fewGrams, usual: '1 bag' },
      { id: 'fz_spinach', name: 'Frozen spinach', weekly: true, amount: fewGrams, usual: '1 bag' },
      { id: 'fz_beans', name: 'Frozen green beans', weekly: true, amount: fewGrams, usual: '1 bag' },
      { id: 'fz_peas', name: 'Frozen peas', weekly: true, amount: fewGrams, usual: '1 bag' },
      { id: 'fz_straw', name: 'Frozen strawberries', amount: fewGrams, usual: '1 bag (600 g)' },
      { id: 'kimchi', name: 'Kimchi', weekly: true, amount: fewGrams, usual: '1 jar' },
    ],
  },
  {
    name: '🌾 Grains & carbs',
    items: [
      { id: 'bread', name: 'Whole wheat bread', weekly: true, amount: outOf(14, pieces('loaf', 'loaves')), usual: '1 loaf' },
      { id: 'burger_buns', name: 'Whole wheat burger buns', weekly: true, amount: number, usual: 'pack of 4' },
      { id: 'rice', name: 'White rice (jasmine/calrose)', amount: grams, usual: 'the big bag' },
      { id: 'oats', name: 'Rolled oats', amount: fewGrams, usual: '1 kg' },
      { id: 'udon', name: 'Udon, 250 g packs', weekly: true, amount: pieces('pack'), usual: '2 packs' },
      { id: 'soba', name: 'Soba', weekly: true, amount: fewGrams, usual: '1 pack' },
      { id: 'rice_noodles', name: 'Rice noodles', weekly: true, amount: fewGrams, usual: '1 pack' },
    ],
  },
  {
    name: '🥛 Dairy',
    items: [
      { id: 'milk', name: 'Whole milk', lean: 'Milk, 1%', weekly: true, amount: ml, usual: '2 L' },
      { id: 'cheese', name: 'Cheese slices (real cheddar)', amount: number, usual: 'small pack' },
    ],
  },
  {
    name: '🥜 Nuts, seeds & healthy fats',
    items: [
      { id: 'walnuts', name: 'Walnuts', amount: fewGrams, usual: '1 bag' },
      { id: 'almonds', name: 'Almonds (raw or roasted)', amount: fewGrams, usual: '1 bag' },
      { id: 'mixed_nuts', name: 'Mixed nuts (no salt)', amount: fewGrams, usual: '1 bag' },
      { id: 'peanut_butter', name: 'Natural peanut butter', first: true, amount: fewGrams, usual: '1 jar' },
      { id: 'sesame', name: 'Sesame powder/seeds', amount: fewGrams, usual: '1 bag' },
      { id: 'olive_oil', name: 'Olive oil', amount: ml, usual: '1 bottle' },
      { id: 'sesame_oil', name: 'Sesame oil', amount: ml, usual: '1 bottle' },
    ],
  },
  {
    name: '🧂 Pantry & condiments',
    items: [
      { id: 'honey', name: 'Honey', amount: fewGrams, usual: '1 bottle' },
      { id: 'soy_sauce', name: 'Low sodium soy sauce', amount: ml, usual: '1 bottle' },
      { id: 'ponzu', name: 'Ponzu', first: true, amount: ml, usual: '1 bottle' },
      { id: 'miso', name: 'Miso', first: true, amount: fewGrams, usual: '1 tub' },
      { id: 'rice_vinegar', name: 'Rice vinegar', first: true, amount: ml, usual: '1 bottle' },
      { id: 'gochujang', name: 'Gochujang', first: true, amount: fewGrams, usual: '1 tub' },
      { id: 'curry_cubes', name: 'Japanese curry cubes, mild', weekly: true, amount: number, usual: '1 box' },
      { id: 'lemongrass', name: 'Lemongrass paste', first: true, amount: fewGrams, usual: '1 tube' },
      { id: 'five_spice', name: 'Five-spice powder', first: true, amount: fewGrams, usual: '1 jar' },
      { id: 'broth', name: 'Chicken broth, no salt added', weekly: true, amount: ml, usual: '1 carton' },
      { id: 'nori', name: 'Nori', first: true, amount: pieces('sheet'), usual: '1 pack' },
      { id: 'salt', name: 'Salt, pepper, garlic powder', amount: fewGrams, usual: 'what is missing' },
      { id: 'protein_bars', name: 'Protein bars (low sugar)', amount: number, usual: 'box of 12' },
    ],
  },
];

export const SUPPLEMENTS = {
  name: '💊 Supplements',
  items: [
    { id: 'sup_whey', name: 'Whey protein isolate', usual: '1 tub' },
    { id: 'sup_creat', name: 'Creatine', amount: fewGrams, usual: '1 tub' },
    { id: 'sup_psyllium', name: 'Psyllium husk, plain', usual: '1 bag' },
    { id: 'sup_vitd', name: 'Vitamin D3 2,500 IU', usual: '1 bottle' },
    { id: 'sup_k2', name: 'Vitamin K2 MK-7 (Naka)', usual: '1 bottle' },
    { id: 'sup_omega3', name: 'Omega-3 (NutraSea HP)', usual: '1 bottle' },
    { id: 'sup_ala', name: 'Alpha Lipoic Acid 600mg', usual: '1 bottle' },
    { id: 'sup_b12', name: 'B12 methylcobalamin', usual: '1 bottle' },
    { id: 'sup_curc', name: 'Curcumin + piperine', usual: 'finish this one' },
    { id: 'sup_mag', name: 'Magnesium glycinate', usual: '1 bottle' },
    { id: 'sup_preg', name: 'Pregabalin', usual: 'as prescribed' },
  ],
};

export const HOUSEHOLD = {
  name: '🏠 Household',
  items: [
    { id: 'house_tp', name: 'Toilet paper', usual: 'pack' },
    { id: 'house_serum', name: 'Hair serum', usual: '1' },
    { id: 'house_soap', name: 'Soap / body wash', usual: '1' },
    { id: 'house_kpaper', name: 'Kitchen paper', usual: 'pack' },
    { id: 'house_tooth', name: 'Toothpaste', usual: '1' },
    { id: 'house_shampoo', name: 'Shampoo', usual: '1' },
    { id: 'house_deterg', name: 'Dish soap', usual: '1' },
    { id: 'house_laundry', name: 'Laundry detergent', usual: '1' },
    { id: 'house_sponge', name: 'Sponges', usual: 'pack' },
    { id: 'house_trash', name: 'Trash bags', usual: 'box' },
  ],
};

export const ALL_GROCERIES = [...GROCERIES, SUPPLEMENTS, HOUSEHOLD];
