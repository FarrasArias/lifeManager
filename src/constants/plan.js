import { localDate } from '../utils/dates.js';

// The 2027 plan as dates and numbers. Every section reads phases, targets and times from here.
// Class hours only, no names or places: this code is public.

export const PLAN_START = '2027-01-02'; // a Saturday, so plan weeks run Saturday to Friday
export const CUT_START = '2027-03-29';
export const HOLD_START = '2027-06-21';
export const TERM_START = '2027-01-04';
export const TERM_END = '2027-02-26'; // last day of the class timetable we have

const noon = (date) => new Date(`${date}T12:00:00`); // noon, so clock changes can't shift the day
export const weekday = (date) => noon(date).getDay(); // 0 = Sunday
export const daysBetween = (a, b) => Math.round((noon(b) - noon(a)) / 86400000);
export const planWeek = (date) => Math.floor(daysBetween(PLAN_START, date) / 7) + 1;
export function addDays(date, n) {
  const d = noon(date);
  d.setDate(d.getDate() + n);
  return localDate(d);
}

// The latest row that has started by that date
const onDate = (rows, date) => [...rows].reverse().find((row) => row.from <= date) ?? rows[0];

// ── Phases ──────────────────────────────────────────────────────────────────
// sets: how many of the listed sets to do (see targetFor) · left: overrides the reps left to keep
const BUILD = { id: 'build', name: 'Build', sets: 'four', gym: 'Full sets, with a fourth one on the main lifts. Work closer to your limit.' };
const EASY = { id: 'build', name: 'Easy week', sets: 'half', gym: 'Half the sets, same weights.' };
const CUT = { id: 'cut', name: 'Cut', sets: 'listed', gym: 'Keep the weights. Drop up to a quarter of the sets when you are tired.' };

const PHASES = [
  { from: '2026-01-01', id: 'before',  name: 'Before the start', sets: 'two', left: '3', gym: 'Starts Saturday 2 January, or the first Saturday you are home.' },
  { from: PLAN_START,   id: 'restart', name: 'Restart', sets: 'two', left: '3', gym: 'Two sets of everything, with about 80% of the weights saved here. Leave the saved numbers as they are.' },
  { from: '2027-01-16', id: 'restart', name: 'Restart', sets: 'listed', left: '3', gym: 'Full sets with your saved weights. Stop every set with 3 reps left.' },
  { from: '2027-01-30', ...BUILD },
  { from: '2027-02-06', ...EASY },
  { from: '2027-02-13', ...BUILD },
  { from: '2027-03-20', ...EASY },
  { from: '2027-03-27', ...BUILD },
  { from: CUT_START,    ...CUT },
  { from: '2027-05-10', ...CUT, name: 'Diet break' },
  { from: '2027-05-17', ...CUT },
  { from: HOLD_START,   id: 'hold', name: 'Hold', sets: 'listed', gym: 'Four days as usual. Review everything with your doctor and physio.' },
];

// The four big blocks, for the Overview
export const PHASE_TABLE = [
  { id: 'restart', name: 'Restart', dates: '2–29 January',        gym: 'Light, then full sets', elbow: 'Holds, then slow lowering', food: '2,750 kcal' },
  { id: 'build',   name: 'Build',   dates: '30 January – 28 March', gym: 'Closer to your limit. Easy weeks 6–12 February and 20–26 March', elbow: 'Slow lowering, a bit heavier', food: '2,750 kcal, about +0.2 kg a week' },
  { id: 'cut',     name: 'Cut',     dates: '29 March – 20 June',  gym: 'Same weights, fewer sets when tired', elbow: 'Slow full reps, if the physio agrees', food: '2,100 kcal, about −0.45 kg a week. Break at 2,600 on 10–16 May' },
  { id: 'hold',    name: 'Hold',    dates: 'from 21 June',        gym: 'Four days. Review with doctor and physio', elbow: 'Maintenance', food: 'About 2,550 kcal' },
];

const FOOD = [
  { from: '2026-01-01', kcal: 2550, protein: '145 g or more' },
  { from: PLAN_START,   kcal: 2750, protein: '145–165 g' },
  { from: CUT_START,    kcal: 2100, protein: '150–165 g' },
  { from: '2027-05-10', kcal: 2600, protein: '145–165 g' },
  { from: '2027-05-17', kcal: 2100, protein: '150–165 g' },
  { from: HOLD_START,   kcal: 2550, protein: '145–165 g' },
];

const LIGHTS_OUT = [
  { from: '2026-01-01', time: '23:45' },
  { from: '2027-01-09', time: '23:30' },
  { from: '2027-01-16', time: '23:15' },
  { from: '2027-01-23', time: '23:00' },
];

export const CARDIO = [
  { from: PLAN_START,   weeks: '1–2',   session: '20 min', walk: '30 min' },
  { from: '2027-01-16', weeks: '3–4',   session: '25 min', walk: '30 min' },
  { from: '2027-01-30', weeks: '5–8',   session: '30 min', walk: '40 min' },
  { from: '2027-02-27', weeks: '9–12',  session: '30 min', walk: '45 min', extra: 'One of the two with 5 × 2 min at 140–150 bpm' },
  { from: '2027-03-27', weeks: '13–24', session: '30–35 min', walk: '45 min', extra: 'Plus one extra session a week if you feel good' },
];

// Phase 3 of the elbow block never starts by itself: the physio has to agree first
const ELBOW = [
  { from: '2026-01-01', phase: 1 },
  { from: '2027-01-16', phase: 2 },
];
export const ELBOW_REVIEW = '2027-03-27';

export const phaseOn = (date) => onDate(PHASES, date);

// What the plan asks of one exercise on that date
export function targetFor(ex, date) {
  const phase = phaseOn(date);
  const most = ex.four ? 4 : ex.sets;
  const sets = { two: Math.min(2, ex.sets), listed: ex.sets, four: most, half: Math.ceil(most / 2) }[phase.sets];
  const light = phase.id === 'before' || phase.id === 'restart';
  const range = ex.heavy && !light ? ex.heavy : ex.range;
  const left = ex.left && (phase.left ?? ex.left);
  return [`${sets} × ${range}`, left && `${left} left`, ex.tip].filter(Boolean).join(' · ');
}

export const foodOn = (date) => onDate(FOOD, date);
export const cardioOn = (date) => onDate(CARDIO, date);
export const elbowPhaseOn = (date) => onDate(ELBOW, date).phase;
export const lightsOutOn = (date) => onDate(LIGHTS_OUT, date).time;
export const wakeOn = (date) => ([0, 6].includes(weekday(date)) ? '7:45' : '7:15');

// ── The week ────────────────────────────────────────────────────────────────
// gym: which list in exercises.js · evening: which list in dailySets.js
export const WEEK = {
  6: { name: 'Saturday',  title: 'Upper A',             does: 'Chest, back, arms · elbow and neck block', gym: 'sat', elbow: true },
  0: { name: 'Sunday',    title: 'Lower A + food prep', does: 'Glutes, hamstrings, back · hands and elbow rest', gym: 'sun' },
  1: { name: 'Monday',    title: 'Upper B',             does: 'Back, shoulders, arms · elbow and neck block', gym: 'mon', elbow: true },
  2: { name: 'Tuesday',   title: 'Cardio + core',       does: 'Evening, 45 min', evening: 'tue' },
  3: { name: 'Wednesday', title: 'Lower B',             does: 'Quads, back, a little arms · elbow and neck block', gym: 'wed', elbow: true },
  4: { name: 'Thursday',  title: 'Walk + daily sets',   does: 'Longest class day: 25 min walk between classes' },
  5: { name: 'Friday',    title: 'Cardio + glutes',     does: 'Evening, 45 min', evening: 'fri' },
};
export const WEEK_ORDER = [6, 0, 1, 2, 3, 4, 5];

// ── Class hours ─────────────────────────────────────────────────────────────
const CLASSES = [
  { day: 1, start: '13:00', end: '16:00', from: '2027-01-04', to: '2027-02-22', off: ['2027-02-15'] },
  { day: 2, start: '9:00',  end: '13:00', from: '2027-01-05', to: '2027-02-23' },
  { day: 2, start: '13:00', end: '16:00', from: '2027-01-12', to: '2027-02-02' },
  { day: 3, start: '13:00', end: '16:00', from: '2027-01-13', to: '2027-01-27' },
  { day: 4, start: '9:00',  end: '13:00', from: '2027-01-07', to: '2027-02-25' },
  { day: 4, start: '13:00', end: '16:00', from: '2027-01-07', to: '2027-02-18' },
  { day: 4, start: '17:00', end: '20:00', from: '2027-01-07', to: '2027-02-25' },
  { day: 5, start: '9:00',  end: '12:00', from: '2027-01-08', to: '2027-02-19' },
  { day: 5, start: '13:00', end: '16:00', from: '2027-01-08', to: '2027-02-19' },
];

export function classesOn(date) {
  return CLASSES.filter((c) => c.day === weekday(date) && c.from <= date && date <= c.to && !c.off?.includes(date));
}
