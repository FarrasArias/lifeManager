// Everything that can be bought. Ticks are saved under these ids: add new ones, never rename or remove.

const up = (n, step) => Math.ceil(n / step - 0.05) * step;
const weight = (step) => (n) => (n > 950 ? `${up(n / 1000, 0.1).toFixed(1).replace('.0', '')} kg` : `${up(n, step)} g`);
const grams = weight(50);
const fewGrams = weight(5);
const litres = (n) => (n > 950 ? `${up(n / 1000, 0.5)} L` : `${up(n, 10)} ml`);
const ml = (n) => (n === 0 ? 'a few drops' : litres(n));
const number = (n) => String(up(n, 1));
const pieces = (one, many = `${one}s`) => (n) => `${number(n)} ${up(n, 1) === 1 ? one : many}`;
const outOf = (size, format) => (n) => format(n / size); // grams to pieces of that size
const just = (text) => () => text; // enough for weeks, whatever the amount

// Food for the meals. Only the week's meals decide: what they need can be ticked, the rest is grey.
// amount: turns what the week needs into text · lean: what to buy in the cut
// lasts: good for weeks, so its tick stays the next weeks until it is unticked
export const GROCERIES = [
  {
    name: '🥚 Proteins',
    items: [
      { id: 'chicken_thighs', name: 'Chicken thighs, skinless', amount: grams },
      { id: 'ground_turkey', name: 'Extra lean ground turkey, 454 g packs', amount: outOf(454, pieces('pack')) },
      { id: 'ground_meat', name: 'Extra lean ground beef', amount: grams },
      { id: 'beef_strips', name: 'Beef sirloin, in strips', amount: grams },
      { id: 'pork_tenderloin', name: 'Pork tenderloin', amount: grams },
      { id: 'eggs', name: 'Eggs (large)', amount: number },
      { id: 'yogurt', name: 'Plain Greek yogurt, 2%', lean: 'Plain Greek yogurt, fat-free', amount: grams },
      { id: 'salmon', name: 'Salmon fillet, about 160 g', amount: number },
      { id: 'mackerel', name: 'Mackerel fillet, about 150 g', amount: number },
      { id: 'shrimp', name: 'Frozen shrimp, peeled', amount: fewGrams },
      { id: 'tuna', name: 'Canned tuna in water', amount: pieces('can') },
      { id: 'tofu', name: 'Extra firm tofu', amount: outOf(350, pieces('block')) },
      { id: 'rotisserie', name: 'Rotisserie chicken', amount: outOf(500, number) },
      { id: 'gyoza', name: 'Frozen gyoza', amount: number },
      { id: 'whey', name: 'Whey protein isolate', lasts: true, amount: outOf(30, pieces('scoop')) },
    ],
  },
  {
    name: '🥬 Fruits & vegetables',
    items: [
      { id: 'broccoli', name: 'Broccoli, or pre-cut', amount: grams },
      { id: 'bok_choy', name: 'Bok choy or other greens', amount: grams },
      { id: 'carrots', name: 'Carrots', amount: grams },
      { id: 'onions', name: 'Onions', amount: outOf(110, number) },
      { id: 'cabbage', name: 'Shredded cabbage', amount: grams },
      { id: 'cucumber', name: 'Cucumber', amount: outOf(300, number) },
      { id: 'bean_sprouts', name: 'Bean sprouts', amount: grams },
      { id: 'ginger_garlic', name: 'Ginger, garlic, scallions', amount: just('1 each') },
      { id: 'basil', name: 'Thai basil, or regular', amount: just('1 bunch') },
      { id: 'bananas', name: 'Bananas', amount: number },
      { id: 'apples', name: 'Apples', amount: number },
      { id: 'grapefruit', name: 'Mandarins or oranges', amount: number },
      { id: 'avocados', name: 'Avocados', amount: number },
      { id: 'lemon', name: 'Lemon or lime', amount: number },
      { id: 'fz_berries', name: 'Frozen mixed berries', amount: grams },
      { id: 'fz_veggies', name: 'Frozen stir-fry veggies', amount: grams },
      { id: 'edamame', name: 'Frozen edamame, shelled', amount: fewGrams },
      { id: 'fz_spinach', name: 'Frozen spinach', amount: fewGrams },
      { id: 'fz_beans', name: 'Frozen green beans', amount: fewGrams },
      { id: 'fz_peas', name: 'Frozen peas', amount: fewGrams },
      { id: 'kimchi', name: 'Kimchi', amount: fewGrams },
    ],
  },
  {
    name: '🌾 Grains & carbs',
    items: [
      { id: 'rice', name: 'White rice (jasmine/calrose)', lasts: true, amount: grams },
      { id: 'oats', name: 'Rolled oats', lasts: true, amount: fewGrams },
      { id: 'bread', name: 'Whole wheat bread', amount: outOf(14, pieces('loaf', 'loaves')) },
      { id: 'burger_buns', name: 'Whole wheat burger buns', amount: number },
      { id: 'udon', name: 'Udon, 250 g packs', amount: pieces('pack') },
      { id: 'soba', name: 'Soba', amount: fewGrams },
      { id: 'rice_noodles', name: 'Rice noodles', amount: fewGrams },
    ],
  },
  {
    name: '🥛 Dairy',
    items: [
      { id: 'milk', name: 'Whole milk', lean: 'Milk, 1%', amount: ml },
    ],
  },
  {
    name: '🥜 Nuts, seeds & oils',
    items: [
      { id: 'walnuts', name: 'Walnuts', lasts: true, amount: fewGrams },
      { id: 'almonds', name: 'Almonds (raw or roasted)', lasts: true, amount: fewGrams },
      { id: 'peanut_butter', name: 'Natural peanut butter', lasts: true, amount: just('1 jar') },
      { id: 'sesame', name: 'Sesame powder/seeds', lasts: true, amount: fewGrams },
      { id: 'olive_oil', name: 'Olive oil', lasts: true, amount: ml },
      { id: 'sesame_oil', name: 'Sesame oil', lasts: true, amount: ml },
    ],
  },
  {
    name: '🧂 Pantry & condiments',
    items: [
      { id: 'soy_sauce', name: 'Low sodium soy sauce', lasts: true, amount: ml },
      { id: 'ponzu', name: 'Ponzu', lasts: true, amount: just('1 bottle') },
      { id: 'miso', name: 'Miso', lasts: true, amount: just('1 tub') },
      { id: 'rice_vinegar', name: 'Rice vinegar', lasts: true, amount: just('1 bottle') },
      { id: 'nori', name: 'Nori', lasts: true, amount: just('1 pack') },
      { id: 'gochujang', name: 'Gochujang', lasts: true, amount: just('1 tub') },
      { id: 'lemongrass', name: 'Lemongrass paste', lasts: true, amount: just('1 tube') },
      { id: 'five_spice', name: 'Five-spice powder', lasts: true, amount: just('1 jar') },
      { id: 'curry_cubes', name: 'Japanese curry, mild', amount: pieces('cube') },
      { id: 'broth', name: 'Chicken broth, no salt added', amount: ml },
    ],
  },
];

// Always there, whatever is cooked: no meal uses it, or it is used every day like the honey.
// The user marks what to buy. usual: how much
export const PERMANENT = [
  {
    name: '🍯 Basics',
    items: [
      { id: 'honey', name: 'Honey', usual: '1 bottle' },
      { id: 'mixed_nuts', name: 'Mixed nuts (no salt)', usual: '1 bag' },
      { id: 'salt', name: 'Salt, pepper, garlic powder' },
      { id: 'fz_straw', name: 'Frozen strawberries', usual: '1 bag' },
      { id: 'cheese', name: 'Cheese slices (real cheddar)', usual: '1 pack' },
      { id: 'protein_bars', name: 'Protein bars (low sugar)', usual: 'box of 12' },
    ],
  },
  {
    name: '💊 Supplements',
    items: [
      { id: 'sup_whey', name: 'Whey protein isolate', usual: '1 tub' },
      { id: 'sup_creat', name: 'Creatine', usual: '1 tub' },
      { id: 'sup_psyllium', name: 'Psyllium husk, plain', usual: '1 bag' },
      { id: 'sup_vitd', name: 'Vitamin D3 2,500 IU', usual: '1 bottle' },
      { id: 'sup_k2', name: 'Vitamin K2 MK-7 (Naka)', usual: '1 bottle' },
      { id: 'sup_omega3', name: 'Omega-3 (NutraSea HP)', usual: '1 bottle' },
      { id: 'sup_ala', name: 'Alpha Lipoic Acid 600mg', usual: '1 bottle' },
      { id: 'sup_b12', name: 'B12 methylcobalamin', usual: '1 bottle' },
      { id: 'sup_curc', name: 'Curcumin + piperine' },
      { id: 'sup_mag', name: 'Magnesium glycinate', usual: '1 bottle' },
      { id: 'sup_preg', name: 'Pregabalin' },
    ],
  },
  {
    name: '🏠 Household',
    items: [
      { id: 'house_tp', name: 'Toilet paper' },
      { id: 'house_serum', name: 'Hair serum' },
      { id: 'house_soap', name: 'Soap / body wash' },
      { id: 'house_kpaper', name: 'Kitchen paper' },
      { id: 'house_tooth', name: 'Toothpaste' },
      { id: 'house_shampoo', name: 'Shampoo' },
      { id: 'house_deterg', name: 'Dish soap' },
      { id: 'house_laundry', name: 'Laundry detergent' },
      { id: 'house_sponge', name: 'Sponges' },
      { id: 'house_trash', name: 'Trash bags' },
    ],
  },
];

export const ALL_GROCERIES = [...GROCERIES, ...PERMANENT];
