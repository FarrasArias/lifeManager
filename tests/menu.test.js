// The meal picker: every mix has to fit the day, and the grocery list has to follow the picks.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { ALL_GROCERIES } from '../src/constants/groceries.js';
import { DINNER_SLOTS, FOODS, MENU, PSYLLIUM, SAUCES, SHAKE, STANDARD_WEEK, THURSDAY_LATE, WITH_SHAKE } from '../src/constants/menu.js';
import { addDays, CUT_START, HOLD_START, PLAN_START } from '../src/constants/plan.js';
import {
  averageDay, foodWeek, groceriesFor, mealsByDay, nutrition, onList, pickedIn, picksFor, portionsFor, portionsOn, shopWeek, sundayPrep, withPick, withStandardWeek,
} from '../src/utils/mealWeek.js';

const ITEMS = new Map(ALL_GROCERIES.flatMap((section) => section.items).map((item) => [item.id, item]));
const MEALS = MENU.flatMap((group) => group.options);
const WEEK = PLAN_START;
const CUT_WEEK = addDays(CUT_START, -2); // the Saturday before
const only = (picks) => ({ ...Object.fromEntries(MEALS.map((meal) => [meal.id, 0])), ...picks });
const row = (id, { picks = STANDARD_WEEK, week = WEEK, marks = {}, ticks = {} } = {}) => onList(ITEMS.get(id), groceriesFor(picks, week), marks, ticks);

// ── The meals ──

test('every ingredient has its numbers and its line on the grocery list', () => {
  const uses = [...MEALS, SHAKE].flatMap((meal) => [meal.full, meal.small]).concat(Object.values(WITH_SHAKE), Object.values(THURSDAY_LATE));
  for (const id of uses.flatMap(Object.keys)) assert.ok(FOODS[id], id);
  for (const [id, food] of Object.entries(FOODS)) {
    assert.ok(ITEMS.has(food.item), id);
    assert.ok(food.kcal >= 0 && food.protein * 4 <= food.kcal * 1.15 && (food.name || food.piece), id); // protein alone has 4 kcal a gram
  }
  for (const id of [...MEALS, ...SAUCES].flatMap(({ also = {} }) => Object.keys(also))) assert.ok(ITEMS.has(id), id);
});

for (const [size, kcal, least] of [['full', 2750, 150], ['small', 2100, 135]]) {
  test(`any mix of meals fits a ${kcal} kcal day`, () => {
    const fixed = nutrition({ ...SHAKE[size], ...WITH_SHAKE[size] });
    const mixes = MENU.reduce(
      (days, group) => days.flatMap((day) => group.options.map((meal) => {
        const more = nutrition(meal[size]);
        return { kcal: day.kcal + more.kcal, protein: day.protein + more.protein };
      })),
      [{ kcal: fixed.kcal + PSYLLIUM.kcal, protein: fixed.protein }],
    );
    assert.equal(mixes.length, 4 * 7 * 11 * 4);
    for (const day of mixes) {
      assert.ok(Math.abs(day.kcal - kcal) <= kcal * 0.06, `${day.kcal} kcal`);
      assert.ok(day.protein >= least, `${day.protein} g protein`);
    }
  });
}

test('portions follow the phase, and around 2,550 kcal the snack is what goes', () => {
  assert.deepEqual(portionsFor(WEEK), { kcal: 2750, size: 'full', snack: true });
  assert.deepEqual(portionsFor(CUT_WEEK), { kcal: 2100, size: 'small', snack: true });
  assert.deepEqual(portionsOn('2027-05-12'), { kcal: 2600, size: 'full', snack: false });
  for (const week of [WEEK, foodWeek('2027-05-12'), foodWeek(addDays(HOLD_START, 7))]) {
    const portions = portionsFor(week);
    assert.ok(Math.abs(averageDay(STANDARD_WEEK, portions).kcal - portions.kcal) <= 75, week);
  }
});

// ── The week ──

test('a food week starts on Saturday, and from Friday on the list is for the next one', () => {
  assert.equal(shopWeek('2026-12-28'), '2027-01-02'); // before the plan starts
  assert.equal(foodWeek('2027-01-08'), '2027-01-02');
  assert.equal(shopWeek('2027-01-07'), '2027-01-02');
  assert.equal(shopWeek('2027-01-08'), '2027-01-09');
  assert.equal(shopWeek('2027-01-09'), '2027-01-09');
});

test('the standard week fills every meal and has both oily fish', () => {
  for (const group of MENU) assert.equal(pickedIn(group, STANDARD_WEEK), group.need, group.id);
  const days = mealsByDay(STANDARD_WEEK);
  for (const day of [0, 1, 2, 3, 4, 5, 6]) {
    assert.ok(days[day].breakfast && days[day].lunch && days[day].snack, `day ${day}`);
    assert.equal(Boolean(days[day].dinner), DINNER_SLOTS.includes(`${day}D`), `dinner ${day}`);
  }
  assert.equal(days[4].second.id, 'l_bulgogi');
  assert.deepEqual([days[2].dinner.id, days[5].dinner.id], ['d_salmon', 'd_mackerel']);
});

test('the soba is eaten first, it does not freeze', () => {
  const days = mealsByDay(only({ l_curry: 4, l_soba: 2 }));
  assert.deepEqual([1, 2, 3].map((day) => days[day].lunch.id), ['l_soba', 'l_soba', 'l_curry']);
});

test('the Sunday prep cooks what was picked', () => {
  const steps = sundayPrep(only({ l_char_siu: 3, l_curry: 3, s_eggs: 3 }), WEEK);
  const text = steps.map((step) => `${step.name}. ${step.how}`).join('\n');
  for (const part of ['Char siu pork, 3 boxes', '650 g raw', 'Mild turkey curry, 3 boxes', 'Boil 6 eggs', 'Pack 6 boxes']) assert.ok(text.includes(part), part);
  assert.ok(!text.toLowerCase().includes('chicken'));
  assert.equal(new Set(steps.map((step) => step.id)).size, steps.length);
});

// ── The picks ──

test('a week starts as the one before it, and changing it leaves other weeks alone', () => {
  const [first, second, third, fourth] = [0, 7, 14, 21].map((n) => addDays(WEEK, n));
  assert.deepEqual(picksFor({}, first), STANDARD_WEEK);
  let saved = withPick({}, first, 'd_burger', 3);
  assert.equal(picksFor(saved, second).d_burger, 3);
  saved = withPick(saved, third, 'd_salmon', 2); // the third week is set up now
  saved = withPick(saved, first, 'd_burger', 0);
  assert.deepEqual([first, second, third, fourth].map((week) => picksFor(saved, week).d_burger), [0, 0, 3, 3]);
  assert.deepEqual([first, second, third, fourth].map((week) => picksFor(saved, week).d_salmon), [1, 1, 2, 2]);
  const standard = picksFor(withStandardWeek(saved, first), first);
  for (const meal of MEALS) assert.equal(standard[meal.id] ?? 0, STANDARD_WEEK[meal.id] ?? 0, meal.id);
});

// ── The list ──

test('the groceries add up from the picks', () => {
  const need = groceriesFor(only({ d_burger: 2 }), WEEK);
  const text = (id) => ITEMS.get(id).amount(need[id].amount);
  assert.equal(text('ground_turkey'), '1 pack'); // 4 patties
  assert.equal(text('burger_buns'), '2');
  assert.equal(text('eggs'), '2');
  assert.equal(text('fz_veggies'), '400 g');
  assert.equal(text('whey'), '7 scoops'); // the daily shake
  assert.equal(text('bananas'), '6');
  assert.equal(need.salmon, undefined);
  assert.equal(ITEMS.get('salmon').amount(groceriesFor(only({ d_salmon: 2 }), WEEK).salmon.amount), '2');
});

test('every amount on the list reads well, for every meal and phase', () => {
  for (const week of [WEEK, CUT_WEEK]) {
    for (const meal of MEALS) {
      for (const [id, { amount }] of Object.entries(groceriesFor(only({ [meal.id]: 7 }), week))) {
        if (amount > 0) assert.match(ITEMS.get(id).amount(amount), /^[1-9][\d.]*( |,|$)/, `${meal.id} ${id}`);
      }
    }
  }
});

test('fresh food is on the list when a meal needs it, and what lasts for weeks is not', () => {
  assert.equal(row('salmon').listed, true);
  assert.equal(row('salmon', { picks: only({ d_burger: 7 }) }).listed, false);
  assert.equal(row('honey').listed, false);
  // Not on the old list, so the app can't know it is at home: listed until it was ticked once
  assert.equal(row('ponzu').listed, true);
  assert.equal(row('ponzu', { marks: { ponzu: false } }).listed, false);
});

test('what was marked as run out stays on the list whatever is picked, also in later weeks', () => {
  const marks = { honey: true, cheese: true, house_tp: true, salmon: true };
  for (const week of [WEEK, addDays(WEEK, 7), CUT_WEEK]) {
    for (const id of Object.keys(marks)) assert.equal(row(id, { marks, week, picks: only({}) }).listed, true, id);
  }
});

test('a tick stays when a meal goes, and opens again when there is more to buy', () => {
  const picks = only({ d_salmon: 1 });
  const ticks = { salmon: row('salmon', { picks }).amount };
  assert.equal(row('salmon', { picks, ticks }).ticked, true);
  assert.equal(row('salmon', { picks: only({}), ticks }).ticked, true);
  assert.equal(row('salmon', { picks: only({ d_salmon: 2 }), ticks }).ticked, false);
  const two = { ground_turkey: row('ground_turkey', { picks: only({ d_burger: 3 }) }).amount }; // two packs cover 3 or 4 burgers
  assert.deepEqual([4, 5].map((n) => row('ground_turkey', { picks: only({ d_burger: n }), ticks: two }).ticked), [true, false]);
});
