import SundayPrep from '../components/SundayPrep';
import { Card, Facts, P } from '../components/shared';
import { useToday } from '../hooks/useToday';
import { FAST_MEALS, flavourFor, FLAVOURS, MEALS, NORMAL_DAY, SAUCES, TARGETS } from '../constants/food';
import { foodOn, phaseOn, WEEK, weekday } from '../constants/plan';
import { C } from '../constants/colors';
import { MONO } from '../constants/sections';

const COLOR = '#d97706';
const MONDAY_FIRST = [1, 2, 3, 4, 5, 6, 0];

export default function FoodPlan() {
  const today = useToday();
  const cutting = foodOn(today).kcal < 2300;
  const mode = cutting ? 'cut' : 'build';
  const day = NORMAL_DAY[mode];
  const flavour = flavourFor(today);

  return (
    <>
      <Card title={`Targets now: ${phaseOn(today).name}`} color={COLOR}>
        <Facts rows={TARGETS[mode]} />
        <P style={{ fontSize: 13, margin: '12px 0 0' }}>
          {cutting ? 'Break week at 2,600 kcal on 10–16 May. The cut ends on 20 June.' : 'The cut starts on Monday 29 March: 2,100 kcal for 12 weeks.'} Weigh yourself 3–4 mornings a week and only look at the average.
        </P>
      </Card>

      <Card title="Meals this week" color={COLOR}>
        {MONDAY_FIRST.map((d) => (
          <div key={d} style={{
            display: 'flex', gap: 10, padding: '8px 0', borderBottom: `1px solid ${C.divider}`, fontSize: 13, lineHeight: 1.5,
            fontWeight: d === weekday(today) ? 600 : 400,
          }}>
            <span style={{ width: 36, flexShrink: 0, fontFamily: MONO, color: COLOR }}>{WEEK[d].name.slice(0, 3)}</span>
            <span style={{ color: C.textSecondary }}>
              {MEALS[d].lunch}<br />
              {MEALS[d].second && <>16:35: {MEALS[d].second}<br /></>}
              <span style={{ color: C.textPrimary }}>{MEALS[d].dinner}</span>
            </span>
          </div>
        ))}
        <P style={{ fontSize: 13, margin: '12px 0 0' }}><strong>When a day goes wrong:</strong> {FAST_MEALS}</P>
      </Card>

      <SundayPrep />

      <Card title="A normal day" color={COLOR}>
        {day.map(([meal, what, kcal, protein]) => (
          <div key={meal} style={{ padding: '7px 0', borderBottom: `1px solid ${C.divider}`, fontSize: 13, lineHeight: 1.5 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10 }}>
              <strong>{meal}</strong>
              {kcal && <span style={{ fontFamily: MONO, fontSize: 11, color: C.textMuted, whiteSpace: 'nowrap' }}>{kcal} kcal · {protein} g</span>}
            </div>
            <span style={{ color: C.textSecondary }}>{what}</span>
          </div>
        ))}
        <P style={{ fontSize: 13, margin: '12px 0 0' }}>
          {cutting
            ? 'About 2,000 kcal and 161 g protein. 100 kcal left for sauces or a treat.'
            : 'About 2,700 kcal and 169 g protein. Savoury breakfast instead: 3 eggs, 2 slices of toast, some avocado, an apple.'}
        </P>
      </Card>

      <Card title="Sauces and flavours" color={COLOR}>
        <Facts rows={SAUCES} />
        <P style={{ fontSize: 13, margin: '12px 0 6px' }}><strong>A different flavour every week</strong>, same prep. Go easy on chilli and fried food if the reflux wakes up.</P>
        {FLAVOURS.map((f) => (
          <div key={f.chicken} style={{ fontSize: 13, padding: '4px 0', color: f === flavour ? COLOR : C.textSecondary }}>
            {f.chicken} · {f.beef}
          </div>
        ))}
      </Card>
    </>
  );
}
