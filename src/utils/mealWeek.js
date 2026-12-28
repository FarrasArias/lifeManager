import {
  DINNER_SLOTS, FOODS, MENU, PSYLLIUM, SAUCES, SHAKE, STANDARD_WEEK, THURSDAY_LATE, WITH_SHAKE,
} from '../constants/menu.js';
import { addDays, foodOn, PLAN_START, planWeek, weekday } from '../constants/plan.js';

// From the meals picked for a week to its days, its Sunday prep and its groceries.
// No React or saved data in here, so it can be tested on its own (tests/menu.test.js).

// ── Weeks ───────────────────────────────────────────────────────────────────

// A food week runs from the Saturday shop to the Friday after it, like the plan weeks. The plan's first one is the first.
export function foodWeek(date) {
  const saturday = addDays(date, -((weekday(date) + 1) % 7));
  return saturday < PLAN_START ? PLAN_START : saturday;
}

// The week to shop for: from Friday on, the next one
export const shopWeek = (date) => foodWeek(addDays(date, 1));

// saved: { saturday: { mealId: times } }, with only what was changed in that week. Every week starts
// as the one before it, so small changes made on two devices can be merged without losing one.
export function picksFor(saved, week) {
  const changes = Object.keys(saved).filter((w) => w <= week).sort().map((w) => saved[w]);
  return Object.assign({}, STANDARD_WEEK, ...changes);
}

export function withPick(saved, week, id, n) {
  const next = { ...saved, [week]: { ...saved[week], [id]: n } };
  // A later week that was already set up keeps what it showed
  const later = Object.keys(saved).filter((w) => w > week).sort()[0];
  if (later && !(id in saved[later])) next[later] = { ...saved[later], [id]: picksFor(saved, later)[id] ?? 0 };
  return next;
}

export const withStandardWeek = (saved, week) => MENU.flatMap((group) => group.options)
  .reduce((all, { id }) => withPick(all, week, id, STANDARD_WEEK[id] ?? 0), saved);

export function portionsOn(date) {
  const { kcal } = foodOn(date);
  const cut = kcal < 2300;
  return { kcal, size: cut ? 'small' : 'full', snack: cut || kcal > 2650 }; // around 2,550 the snack is what goes
}

// The phases change on a Monday, so the Monday decides for the whole week
export const portionsFor = (week) => portionsOn(addDays(week, 2));

export const sauceFor = (week) => SAUCES[(Math.max(planWeek(week), 1) - 1) % SAUCES.length];

// ── Numbers ─────────────────────────────────────────────────────────────────

const sum = (list, value) => list.reduce((total, x) => total + value(x), 0);
const addUp = (list) => ({ kcal: sum(list, (x) => x.kcal), protein: sum(list, (x) => x.protein) });
const times = ({ kcal, protein }, n) => ({ kcal: kcal * n, protein: protein * n });

export const nutrition = (uses) => addUp(Object.entries(uses).map(([id, n]) => times(FOODS[id], FOODS[id].piece ? n : n / 100)));

export const pickedIn = (group, picks) => sum(group.options, (meal) => picks[meal.id] ?? 0);
export const groupsFor = ({ snack }) => MENU.filter((group) => snack || group.id !== 'snack');
export const oilyFish = (picks) => sum(MENU.flatMap((group) => group.options), (meal) => (meal.oilyFish ? picks[meal.id] ?? 0 : 0));

// About how much one meal of the group has. They are all close to this.
export const groupKcal = (group, size) => Math.round(sum(group.options, (meal) => nutrition(meal[size]).kcal) / group.options.length / 10) * 10;

// An average day of that week: one row per meal, and the total
export function averageDay(picks, portions) {
  const { size } = portions;
  const slot = (id) => {
    const group = MENU.find((g) => g.id === id);
    const n = pickedIn(group, picks);
    return n === 0 ? null : times(addUp(group.options.map((meal) => times(nutrition(meal[size]), picks[meal.id] ?? 0))), 1 / n);
  };
  const rows = [
    ['Breakfast', slot('breakfast')],
    ['Lunch box', slot('box')],
    [size === 'full' ? 'Your shake and a banana' : 'Your shake', nutrition({ ...SHAKE[size], ...WITH_SHAKE[size] })],
    ['Dinner', slot('dinner')],
    ['Snack', portions.snack ? slot('snack') : null],
    ['Psyllium', PSYLLIUM],
  ].filter(([, row]) => row);
  return { rows, ...addUp(rows.map(([, row]) => row)) };
}

// ── Amounts as text ─────────────────────────────────────────────────────────

const PARTS = { 25: '¼', 33: '⅓', 50: '½', 67: '⅔', 75: '¾' };
function count(n) {
  const whole = Math.floor(n + 0.001);
  return `${whole || ''}${PARTS[Math.round((n - whole) * 100)] ?? ''}`;
}

export const amounts = (uses) => Object.entries(uses).map(([id, n]) => {
  const { piece, name, liquid } = FOODS[id];
  return piece ? `${count(n)} ${piece[n > 1 ? 1 : 0]}` : `${n} ${liquid ? 'ml' : 'g'} ${name}`;
});

// ── Groceries ───────────────────────────────────────────────────────────────

// { itemId: { amount, meals: [names] } }: all that the week's meals and the daily shake use
export function groceriesFor(picks, week) {
  const portions = portionsFor(week);
  const { size } = portions;
  const need = {};
  const add = (item, amount, name) => {
    need[item] ??= { amount: 0, meals: [] };
    need[item].amount += amount;
    if (!need[item].meals.includes(name)) need[item].meals.push(name);
  };
  const addMeal = (uses, n, name) => Object.entries(uses).forEach(([id, amount]) => add(FOODS[id].item, amount * n * (FOODS[id].buy ?? 1), name));

  addMeal(SHAKE[size], 7, 'Your shake');
  addMeal(WITH_SHAKE[size], 6, 'With your shake');
  addMeal(THURSDAY_LATE[size], 1, 'Thursday night');
  groupsFor(portions).flatMap((group) => group.options).forEach((meal) => {
    const n = picks[meal.id] ?? 0;
    if (n === 0) return;
    addMeal(meal[size], n, meal.name);
    const also = { ...meal.also, ...(meal.sauce && sauceFor(week).also) };
    Object.entries(also).forEach(([item, amount]) => add(item, amount * n, meal.name));
  });
  return need;
}

// One food on the week's list. Only the meals decide whether it is needed, never an older tick.
// ticks: { saturday: { itemId: amount } }, what was ticked in each week's list and for how much
export function onList(item, need, ticks, week) {
  const use = need[item.id];
  if (!use) return { needed: false, ticked: false };
  const from = item.lasts ? Object.keys(ticks).filter((w) => w <= week && ticks[w][item.id] !== undefined).sort().pop() : week;
  const got = ticks[from]?.[item.id] ?? null; // null once it is unticked
  const enough = item.lasts || got >= use.amount || item.amount(got) === item.amount(use.amount); // else there is more to buy now
  return { needed: true, ticked: got !== null && enough };
}

// ── Days ────────────────────────────────────────────────────────────────────

const mealsIn = (id, picks) => MENU.find((group) => group.id === id).options.flatMap((meal) => Array(picks[meal.id] ?? 0).fill(meal));

// Gives every meal the first free place that suits it. Extra meals stay without one.
function place(meals, places) {
  const free = new Set(places);
  const placed = {};
  meals.forEach((meal) => {
    const spot = [...(meal.best ?? []), ...places].find((p) => free.has(p));
    if (spot === undefined) return;
    free.delete(spot);
    placed[spot] = meal;
  });
  return placed;
}

const DAYS = [6, 0, 1, 2, 3, 4, 5];

// Boxes in cooking order: what does not freeze goes first, for the start of the week
const boxesIn = (picks) => mealsIn('box', picks).sort((a, b) => Number(Boolean(b.fridge)) - Number(Boolean(a.fridge)));

// A suggestion by weekday (0 = Sunday), so nobody has to decide. Any other order works too.
export function mealsByDay(picks) {
  const breakfast = place(mealsIn('breakfast', picks), DAYS);
  const snack = place(mealsIn('snack', picks), DAYS);
  const dinner = place(mealsIn('dinner', picks), DINNER_SLOTS);
  const box = place(boxesIn(picks), [1, 2, 3, 4, 'second', 5]);
  return Object.fromEntries(DAYS.map((day) => [day, {
    breakfast: breakfast[day],
    lunch: day === 6 || day === 0 ? dinner[`${day}L`] : box[day],
    second: day === 4 ? box.second : undefined,
    dinner: dinner[`${day}D`],
    snack: snack[day],
  }]));
}

const OPEN = 'Nothing picked. Quick: tuna, rice and nori, or rotisserie chicken';

// The same for one day, as text
export function dayMenu(picks, day) {
  const meals = mealsByDay(picks)[day];
  const box = (meal) => (meal ? `${meal.name} (${day > 3 && !meal.fridge ? 'freezer' : 'fridge'})` : OPEN);
  const plate = (meal) => meal?.name ?? OPEN;
  return {
    breakfast: plate(meals.breakfast),
    lunch: day === 6 || day === 0 ? plate(meals.lunch) : box(meals.lunch),
    second: day === 4 ? box(meals.second) : undefined,
    dinner: { 4: 'Your shake and a bowl of Greek yogurt', 6: 'Free meal, eat out' }[day] ?? plate(meals.dinner),
    snack: plate(meals.snack),
  };
}

// ── Sunday prep ─────────────────────────────────────────────────────────────

const round = (n, step) => Math.ceil(n / step) * step;

// Ticks are saved by date under these ids (scheduleChecks): only ever add
export function sundayPrep(picks, week) {
  const { size, snack } = portionsFor(week);
  const boxes = boxesIn(picks);
  const kinds = [...new Set(boxes)];
  const days = mealsByDay(picks);
  const tally = (list) => kinds.filter((kind) => list.includes(kind)).map((kind) => `${list.filter((meal) => meal === kind).length} × ${kind.name}`).join(', ');

  const cooked = [...boxes, days[0].dinner].filter(Boolean);
  const rice = round(sum([...cooked, days[1].dinner].filter(Boolean), (meal) => meal[size].rice ?? 0) * FOODS.rice.buy, 50); // Monday uses the cold rice
  const broccoli = round(sum(cooked, (meal) => meal[size].broccoli ?? 0), 50);
  const eggs = sum(groupsFor({ snack }).flatMap((group) => group.options), (meal) => (meal.boiledEggs ? meal[size].egg * (picks[meal.id] ?? 0) : 0));

  // The chicken for Sunday's dinner cooks with the first chicken boxes
  const prepChicken = MENU.flatMap((group) => group.options).find((meal) => meal.id === 'd_prep_chicken');
  const chickenKind = kinds.find((kind) => kind.main === 'chicken');
  const cook = (kind) => {
    const n = boxes.filter((meal) => meal === kind).length;
    const extra = kind === chickenKind ? (picks[prepChicken.id] ?? 0) * prepChicken[size].chicken : 0;
    const raw = round((n * kind[size][kind.main] + extra) * FOODS[kind.main].buy, 50);
    return {
      name: `${kind.name}, ${n} ${n === 1 ? 'box' : 'boxes'}${extra ? ' and Sunday dinner' : ''}`,
      how: `${raw} g raw. ${kind.how}${kind.sauce ? ` Sauce this week: ${sauceFor(week).name.toLowerCase()}.` : ''}`,
    };
  };
  const [first, second, ...more] = kinds;

  return [
    rice > 0 && { id: 'prep_rice', time: '0:00', name: 'Rice cooker on', how: `${rice} g dry. Air fryer or oven to 200 °C` },
    first && { id: 'prep_chicken', time: '0:05', ...cook(first) },
    eggs > 0 && { id: 'prep_eggs', time: '0:15', name: `Boil ${eggs} eggs`, how: '9 min, then cold water' },
    second && { id: 'prep_beef', time: '0:25', ...cook(second) },
    ...more.map((kind) => ({ id: `prep_${kind.id}`, time: 'extra', ...cook(kind) })),
    boxes.length > 0 && {
      id: 'prep_veggies', time: '0:45', name: broccoli > 0 ? 'Broccoli in, sauces in jars' : 'Sauces in jars',
      how: `${broccoli > 0 ? `${broccoli} g, 12–15 min in the oven or air fryer. ` : ''}Spread the rice on a tray to cool`,
    },
    boxes.length > 0 && {
      id: 'prep_assemble', time: '1:05', name: `Pack ${boxes.length} ${boxes.length === 1 ? 'box' : 'boxes'}`,
      how: [`Fridge: ${tally(boxes.slice(0, 3))}`, boxes.length > 3 && `Freezer: ${tally(boxes.slice(3))}`].filter(Boolean).join('. '),
    },
    { id: 'prep_clean', time: '1:20', name: 'Clean up' },
  ].filter(Boolean);
}
