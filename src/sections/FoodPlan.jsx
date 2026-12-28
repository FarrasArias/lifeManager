import MealRow from '../components/MealRow';
import SundayPrep from '../components/SundayPrep';
import { Card, Facts, P } from '../components/shared';
import { useMealPicks } from '../hooks/useMealPicks';
import { useToday } from '../hooks/useToday';
import { FAST_MEALS, TARGETS } from '../constants/food';
import { SAUCES } from '../constants/menu';
import { addDays, foodOn, phaseOn, WEEK, WEEK_ORDER, weekday } from '../constants/plan';
import { C } from '../constants/colors';
import { MONO } from '../constants/sections';
import { dayMonth } from '../utils/dates';
import { averageDay, dayMenu, foodWeek, groupsFor, portionsFor, sauceFor } from '../utils/mealWeek';

const COLOR = '#d97706';

const numbers = ({ kcal, protein }) => `${(Math.round(kcal / 10) * 10).toLocaleString('en-US')} kcal · ${Math.round(protein)} g`;

export default function FoodPlan() {
  const today = useToday();
  const week = foodWeek(today);
  const [picks] = useMealPicks(week);
  const { kcal } = foodOn(today);
  const cutting = kcal < 2300;
  const portions = portionsFor(week);
  const recipes = groupsFor(portions).flatMap((group) => group.options).filter((meal) => picks[meal.id]);
  const average = averageDay(picks, portions);

  return (
    <>
      <Card title={`Targets now: ${phaseOn(today).name}`} color={COLOR}>
        <Facts rows={[['Calories', `${kcal.toLocaleString('en-US')}, every day the same`], ...TARGETS[cutting ? 'cut' : 'build']]} />
        <P style={{ fontSize: 13, margin: '12px 0 0' }}>
          {cutting ? 'Break week at 2,600 kcal on 10–16 May. The cut ends on 20 June.' : 'The cut starts on Monday 29 March: 2,100 kcal for 12 weeks.'} Weigh yourself 3–4 mornings a week and only look at the average.
        </P>
      </Card>

      <Card title={`Meals, ${dayMonth(week)} to ${dayMonth(addDays(week, 6))}`} color={COLOR}>
        <P style={{ fontSize: 13, margin: '0 0 6px' }}>What you picked in Grocery List, spread over the days. Swap days as you like. Your shake comes on top, every day.</P>
        {WEEK_ORDER.map((d) => {
          const menu = dayMenu(picks, d);
          return (
            <div key={d} style={{
              display: 'flex', gap: 10, padding: '8px 0', borderBottom: `1px solid ${C.divider}`, fontSize: 13, lineHeight: 1.5,
              fontWeight: week <= today && d === weekday(today) ? 600 : 400,
            }}>
              <span style={{ width: 36, flexShrink: 0, fontFamily: MONO, color: COLOR }}>{WEEK[d].name.slice(0, 3)}</span>
              <span style={{ color: C.textSecondary }}>
                <span style={{ color: C.textMuted }}>{menu.breakfast}</span><br />
                {menu.lunch}<br />
                {menu.second && <>16:35: {menu.second}<br /></>}
                <span style={{ color: C.textPrimary }}>{menu.dinner}</span>
              </span>
            </div>
          );
        })}
        <P style={{ fontSize: 13, margin: '12px 0 0' }}><strong>When a day goes wrong:</strong> {FAST_MEALS}</P>
      </Card>

      <Card title="Recipes for these meals" color={COLOR}>
        <P style={{ fontSize: 13, margin: 0 }}>Tap one for the amounts and how to make it. Rice, meat and noodles are weighed cooked, unless it says dry or raw.</P>
        {recipes.map((meal) => <MealRow key={meal.id} meal={meal} week={week} />)}
      </Card>

      <SundayPrep />

      <Card title="An average day" color={COLOR}>
        {average.rows.map(([name, row]) => (
          <div key={name} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 10, padding: '7px 0', borderBottom: `1px solid ${C.divider}`, fontSize: 13 }}>
            <span>{name}</span>
            <span style={{ fontFamily: MONO, fontSize: 11, color: C.textMuted, whiteSpace: 'nowrap' }}>{numbers(row)}</span>
          </div>
        ))}
        <P style={{ fontSize: 13, margin: '12px 0 0' }}><strong>Together: {numbers(average)} protein.</strong> The target is {portions.kcal.toLocaleString('en-US')} kcal.</P>
      </Card>

      <Card title="Sauces" color={COLOR}>
        <P style={{ fontSize: 13, margin: '0 0 6px' }}>A different one for the chicken every week, same prep. This week: <strong>{sauceFor(week).name.toLowerCase()}</strong>. Go easy on chilli and fried food if the reflux wakes up.</P>
        <Facts rows={SAUCES.map((sauce) => [sauce.name, sauce.how])} />
        <P style={{ fontSize: 13, margin: '12px 0 0' }}>Amounts are per box, already counted in its calories.</P>
      </Card>
    </>
  );
}
