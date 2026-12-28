import { classesOn, foodOn, cardioOn, lightsOutOn, wakeOn, weekday, WEEK } from './plan.js';
import { MEALS } from './food.js';

const minutes = (time) => { const [h, m] = time.split(':').map(Number); return h * 60 + m; };
const clock = (total) => `${Math.floor(total / 60)}:${String(total % 60).padStart(2, '0')}`;
const shift = (time, by) => clock(minutes(time) + by);

const TRAIN = '#2563eb', FOOD = '#d97706', PILLS = '#7c3aed', MOVE = '#16a34a', REST = '#7c3aed';

// One day as a list of { id, time, icon, label, detail, sups, passive, highlight, color }, in order.
// Ticks are saved by date under these ids (scheduleChecks): only ever add.
export function buildDay(date) {
  const day = weekday(date);
  const week = WEEK[day];
  const meals = MEALS[day];
  const classes = classesOn(date);
  const hasClass = (time) => classes.some((c) => minutes(c.start) <= minutes(time) && minutes(time) < minutes(c.end));
  const weekend = day === 0 || day === 6;
  const thursday = day === 4;
  const eveningSession = Boolean(week.evening);
  const cutting = foodOn(date).kcal < 2300;
  const wake = wakeOn(date);
  const lightsOut = lightsOutOn(date);
  const items = [];
  const add = (id, time, icon, label, detail, extra) => items.push({ id, time, icon, label, detail, ...extra });

  add('wake', wake, '⏰', 'Wake up', 'No deep bending for the first hour or two. Half an hour later at the weekend, not more', { color: FOOD });
  add('am_set', shift(wake, 5), '🙌', 'Morning set, 5 min', 'Hands, nerves, neck. The list is in Physio', { color: MOVE });
  add('breakfast', shift(wake, 15), '🌅', 'Breakfast', cutting
    ? 'Oats, fat-free yogurt, milk and berries. Or 2 eggs, toast and fruit'
    : 'Overnight oats with yogurt, berries and walnuts. Or 3 eggs, toast, avocado and fruit',
  { color: FOOD, sups: 'Creatine, vitamin D3, K2, omega-3' });

  classes.forEach((c, i) => add(`class${i + 1}`, c.start, '📚', `Class ${c.start}–${c.end}`, 'Break A, B or C every hour', { passive: true }));

  if (week.gym) {
    const start = weekend ? '10:00' : '9:30';
    add('snack1', shift(start, -15), '💊', 'Pills with water', null, { color: PILLS, sups: 'ALA + B12, about two hours after breakfast' });
    add('gym', start, '🏋️', `Gym: ${week.title.replace(' + food prep', '')}`, week.elbow
      ? '85 min with warm-up and the elbow and neck block. Strap on'
      : '75 min with warm-up. Hands and elbow rest', { color: TRAIN, highlight: true });
    add('snack2', shift(start, week.elbow ? 95 : 85), '🥤', 'After the gym', cutting ? 'Whey in water, banana' : 'Whey in 300 ml milk, banana', { color: FOOD, sups: 'Whey 25–30 g' });
  } else {
    add('snack1', '10:45', '💊', 'Pills with water, in a break', null, { color: PILLS, sups: 'ALA + B12, two hours or more after breakfast' });
  }

  // Lunch goes in the gap between classes. Some days have none.
  if (weekend) add('lunch', '12:30', '🍱', 'Lunch', meals.lunch, { color: FOOD });
  else if (hasClass('12:15') && hasClass('13:15')) add('lunch', '12:00', '🍱', 'Lunch in the breaks', `No gap today, so eat it in two halves. ${meals.lunch}`, { color: FOOD });
  else add('lunch', hasClass('12:15') ? '13:15' : '12:15', '🍱', 'Lunch', meals.lunch, { color: FOOD });
  add('fruit', '14:30', '🍎', 'Snack', cutting ? 'Apple, fat-free yogurt' : 'Apple, 20 g almonds', { color: FOOD });

  if (day === 0) add('prep', '14:45', '🧑‍🍳', 'Food prep, 90 min', 'Six boxes for the week. Steps in Food Plan', { color: FOOD, highlight: true });

  add('psyllium', day === 0 ? '16:30' : '16:05', '🌾', 'Psyllium', 'Stir into 300 ml water, drink it at once, then another glass', { color: MOVE, sups: 'Two hours or more away from every pill' });

  if (thursday) {
    add('walk', '16:10', '🚶', 'Walk, 25 min', 'Your movement for today', { color: MOVE });
    add('meal2', '16:35', '🍱', 'Main meal', meals.second, { color: FOOD });
    add('dinner', '20:30', '🌙', 'Light dinner', meals.dinner, { color: FOOD, sups: 'Curcumin, if you still take it' });
  } else {
    if (eveningSession) {
      const { session } = cardioOn(date);
      add('cardio', '17:00', '🏃', `${week.title}, 45 min`, `Elliptical ${session}, then the short physio list. In Physio`, { color: TRAIN, highlight: true });
      add('snack2', '17:55', '🥤', 'After training', cutting ? 'Whey in water, banana' : 'Whey in 300 ml milk, banana', { color: FOOD, sups: 'Whey 25–30 g' });
    }
    if (day === 6) add('walk', '17:00', '🚶', `Longer walk, ${cardioOn(date).walk}`, 'Outside, easy pace. The first thing to skip when you are tired', { color: MOVE });
    add('dinner', '19:15', '🌙', 'Dinner', `${meals.dinner}. Finished by 20:00 for the reflux`, { color: FOOD, sups: 'Curcumin, if you still take it' });
  }

  add('wind', shift(lightsOut, -45), '😴', 'Screens down, evening set', 'Stretches and glides, 10 min. The list is in Physio', { color: REST });
  add('meditate', shift(lightsOut, -30), '🧘', 'Breathing, 5 min', 'Count exhales 1–10, repeat', { color: REST, sups: 'Magnesium, pregabalin' });
  add('sleep', lightsOut, '🌜', 'Lights out', 'Back with a pillow under the knees, or side with one between them. Wrists straight', { color: REST });

  return items.sort((a, b) => minutes(a.time) - minutes(b.time));
}
