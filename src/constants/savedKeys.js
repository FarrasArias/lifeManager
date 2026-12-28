// Every name under which the app has saved data, with its empty value. Never rename or remove
// one: the data stays under the old name and looks lost. New data needs a line here first,
// so that it is part of every backup.
export const SAVED_DATA = {
  gymProgress: {},      // { exerciseId: { weight, reps, sets, userNotes, readyToIncrease } }
  gymDayChecks: {},     // { date: { exerciseId: true } }
  physioNotes: {},      // { neck | core | legs | elbow: [{ id, text }] }
  physioChecklist: {},  // { date: { itemId: true } }
  scheduleChecks: {},
  supplementChecks: {},
  dailyHabits: {},
  painLog: [],          // [{ date, scores: { categoryId: 1-5 } }], newest first
  waterTracker: {},     // { date: glasses }
  groceryChecklist: {}, // { itemId: true }, to buy from the permanent list
  groceryBought: {},    // { saturday: { itemId: amount } }, ticked in that week's list, null once unticked
  mealPicks: {},        // { saturday: { mealId: times } }
  planSettings: {},     // { elbowPhase: 1 | 2 | 3 }

  // From sections that are no longer in the menu, or changed
  physioProgram: {},    // the user's own list until 20 Aug 2026: { mon: [{ id, name, description, sets, reps }] }
  intervalPartitions: [],
  scheduleEvents: [],
  groceryPlan: {},
  groceryShowList: false,
  groceryChecked: {},
};
