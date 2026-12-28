import { planWeek } from './plan.js';

// Food for the 2027 plan. The calorie targets by date are in plan.js.

export const TARGETS = {
  build: [
    ['Calories', '2,750, every day the same'],
    ['Protein', '145–165 g'],
    ['Fat and carbs', 'about 80 g and 340 g'],
    ['Fibre', '38 g'],
    ['Weight', '+0.2 kg a week'],
    ['Adjust when', 'the two-week average is flat: add 150. Faster than 0.35 kg a week: remove 150. Waist +4 cm: start the cut early'],
  ],
  cut: [
    ['Calories', '2,100, every day the same'],
    ['Protein', '150–165 g'],
    ['Fat and carbs', 'about 50 g and 250 g'],
    ['Fibre', '35 g or more, it keeps you full'],
    ['Weight', '−0.45 kg a week'],
    ['Adjust when', 'the two-week average is flat: remove 150 or add 2,000 steps. Faster than 0.7 kg a week: add 150'],
  ],
};

export const NORMAL_DAY = {
  build: [
    ['Breakfast', 'Oats 70 g, Greek yogurt 200 g, milk, frozen berries, walnuts, honey. Made the night before', 694, 38],
    ['Lunch box', 'Rice 250 g cooked, chicken thigh 150 g, vegetables, sauce', 720, 48],
    ['After training or afternoon', 'Whey in 300 ml milk, banana', 401, 36],
    ['Dinner', 'Salmon 140 g, rice 200 g, vegetables', 673, 42],
    ['Snack', 'Apple, 20 g almonds', 211, 5],
  ],
  cut: [
    ['Breakfast', 'Oats 50 g, fat-free Greek yogurt 200 g, milk, frozen berries'],
    ['Lunch box', 'Rice 150 g cooked, chicken 150 g, more vegetables, no oil'],
    ['After training or afternoon', 'Whey in water, banana'],
    ['Dinner', 'Salmon 140 g, rice 120 g, more vegetables'],
    ['Snack', 'Apple, fat-free yogurt'],
  ],
};

// By weekday, 0 = Sunday
export const MEALS = {
  1: { lunch: 'Chicken box (fridge)',  dinner: 'Egg fried rice with shrimp or edamame, kimchi on the side' },
  2: { lunch: 'Chicken box, another sauce (fridge)', dinner: 'Salmon in the air fryer, 200 °C for 8–10 min, rice, bok choy' },
  3: { lunch: 'Chicken box, another sauce (fridge)', dinner: 'Udon soup with tofu, egg and frozen vegetables' },
  4: { lunch: 'Beef box (freezer)', second: 'Second beef box. Keep it in a fridge or with an ice pack', dinner: 'Light and late: Greek yogurt, whey, berries, banana' },
  5: { lunch: 'Beef box (freezer)', dinner: 'Mackerel in the air fryer with rice and greens, or sushi' },
  6: { lunch: 'Eggs, rice or toast, fruit', dinner: 'Free meal, eat out' },
  0: { lunch: 'Leftovers, or rotisserie chicken with rice', dinner: 'Fresh chicken from the prep, rice, greens' },
};

export const FAST_MEALS = 'Rotisserie chicken, microwave rice and bagged salad. Or tuna, rice and nori. Five minutes each.';

// Ticks are saved by date under these ids (scheduleChecks): only ever add
export const SUNDAY_PREP = [
  { id: 'prep_rice',     time: '0:00', name: 'Rice cooker on',            how: '750 g dry. Air fryer or oven to 200 °C' },
  { id: 'prep_chicken',  time: '0:05', name: 'Chicken thighs, 1 kg skinless', how: 'In this week\'s sauce. Oven tray 25 min, or air fryer in two rounds of 18 min. Ready at 74 °C inside' },
  { id: 'prep_eggs',     time: '0:15', name: 'Boil 8 eggs',               how: '9 min, then cold water' },
  { id: 'prep_beef',     time: '0:25', name: 'Pan: 800 g lean ground beef or turkey', how: 'Garlic, ginger, soy, a little honey' },
  { id: 'prep_veggies',  time: '0:45', name: 'Broccoli in, sauces in jars', how: '12–15 min. Spread the rice on a tray to cool' },
  { id: 'prep_assemble', time: '1:05', name: 'Pack 6 boxes',              how: '3 chicken boxes to the fridge. 3 beef boxes and 1 spare dinner to the freezer' },
  { id: 'prep_clean',    time: '1:20', name: 'Clean up' },
];

export const PREP_RULES = 'Everything in the fridge within 2 hours, eat it within 3–4 days, reheat to 74 °C. Wednesday night: two beef boxes from the freezer to the fridge. Thursday night: one. Wear the elbow strap, cut with scissors, buy vegetables pre-cut or frozen.';

export const SAUCES = [
  ['Soy-ginger', '3 tbsp low-sodium soy, 1 honey, 1 rice vinegar, ginger, garlic'],
  ['Sesame', '2 tbsp soy, 1 rice vinegar, 1 tsp sesame oil, seeds'],
  ['Miso-honey', '1 tbsp miso, 1 tsp honey, warm water'],
];

// One pair per plan week, in turn
export const FLAVOURS = [
  { chicken: 'Soy-ginger', beef: 'Bulgogi-style beef' },
  { chicken: 'Lemongrass, soy and lime', beef: 'Mild Japanese curry with turkey and carrots' },
  { chicken: 'Miso-honey', beef: 'Thai basil beef, soy instead of fish sauce' },
  { chicken: 'Hainanese-style, ginger and scallion sauce', beef: 'Turkey with mushrooms and sesame' },
];

export const flavourFor = (date) => FLAVOURS[(Math.max(planWeek(date), 1) - 1) % FLAVOURS.length];
