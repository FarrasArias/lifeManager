import { useRef, useState } from 'react';
import { Btn, Card, Count, Facts, P, SmallBtn, SquareBtn } from './shared';
import MealRow from './MealRow';
import { MONO } from '../constants/sections';
import { C } from '../constants/colors';
import { averageDay, groupKcal, groupsFor, oilyFish, pickedIn, portionsFor } from '../utils/mealWeek';

const COLOR = '#d97706';

function Stepper({ name, n, onChange }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', flexShrink: 0 }}>
      <SquareBtn label={`One less: ${name}`} disabled={n === 0} onClick={() => onChange(-1)}>−</SquareBtn>
      <span style={{ width: 28, textAlign: 'center', fontFamily: MONO, fontSize: 15, fontWeight: n ? 700 : 400, color: n ? COLOR : C.textMuted }}>{n}</span>
      <SquareBtn label={`One more: ${name}`} onClick={() => onChange(1)}>+</SquareBtn>
    </div>
  );
}

// "Overnight oats × 5, Eggs on toast × 2 (1 more to pick)"
function Picked({ group, picks }) {
  const names = group.options.filter((meal) => picks[meal.id])
    .map((meal) => (picks[meal.id] > 1 ? `${meal.name}\u00a0×\u00a0${picks[meal.id]}` : meal.name));
  const left = group.need - pickedIn(group, picks);
  return (
    <>
      {names.join(', ')}
      {left !== 0 && <span style={{ color: COLOR }}>{names.length > 0 && ' '}({left > 0 ? `${left} more to pick` : `${-left} more than you need`})</span>}
    </>
  );
}

// What will be cooked in one week. The grocery list, the days and the Sunday prep follow from it.
export default function WeekMeals({ week, picks, change, reset, children }) {
  const [open, setOpen] = useState(false);
  const below = useRef(null);
  const done = () => {
    setOpen(false);
    requestAnimationFrame(() => below.current?.scrollIntoView()); // to the grocery list, once the long list of meals is closed
  };
  const portions = portionsFor(week);
  const { size, snack } = portions;
  const target = portions.kcal.toLocaleString('en-US');
  const groups = groupsFor(portions);
  const day = averageDay(picks, portions);

  return (
    <>
      <Card title="Meals" color={COLOR} action={open && <SmallBtn onClick={done}>done</SmallBtn>}>
        {children}
        <div style={{
          display: 'flex', gap: '4px 16px', flexWrap: 'wrap', padding: '10px 14px', marginBottom: 8,
          background: C.inputBg, borderRadius: 4, border: `1px solid ${C.divider}`, fontSize: 12, fontFamily: MONO,
          position: open ? 'sticky' : 'static', top: 0, zIndex: 1, // stays in view while picking
        }}>
          <span>🎯 {(Math.round(day.kcal / 10) * 10).toLocaleString('en-US')} of {target} kcal a day</span>
          <span>🥩 {Math.round(day.protein)} g protein</span>
          <span>🐟 oily fish {oilyFish(picks)}/2</span>
          {open && groups.map((group) => {
            const n = pickedIn(group, picks);
            return <span key={group.id} style={{ color: n === group.need ? C.checkGreen : COLOR }}>{group.short} {n}/{group.need}</span>;
          })}
        </div>

        {!open && <Facts width={82} color={COLOR} rows={groups.map((group) => [group.short, <Picked key={group.id} group={group} picks={picks} />])} />}

        {open && groups.map((group) => (
          <div key={group.id} style={{ marginTop: 18 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 10 }}>
              <strong style={{ fontSize: 14.5, color: COLOR }}>{group.name}</strong>
              <Count done={pickedIn(group, picks)} total={group.need} />
            </div>
            <div style={{ fontSize: 12.5, color: C.textMuted, lineHeight: 1.5 }}>About {groupKcal(group, size)} kcal each. {group.intro}</div>
            {group.options.map((meal) => (
              <MealRow key={meal.id} meal={meal} week={week}>
                <Stepper name={meal.name} n={picks[meal.id] ?? 0} onChange={(by) => change(meal.id, by)} />
              </MealRow>
            ))}
          </div>
        ))}

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, margin: '16px 0' }}>
          <Btn onClick={open ? done : () => setOpen(true)} style={{ borderColor: COLOR, color: COLOR }}>{open ? 'Done' : 'Change meals'}</Btn>
          {open && <SmallBtn onClick={reset}>back to the standard week</SmallBtn>}
        </div>
        <P style={{ fontSize: 13, margin: 0 }}>
          <strong>Every day, already counted:</strong> your shake with 1 scoop of whey isolate, ½ cup of mixed berries, 1 cup of {size === 'full' ? 'milk' : '1% milk'}, 5 g creatine and ½ spoon of honey.
          {size === 'full' ? ' Plus a banana after training.' : ` What is left up to ${target} is for a sauce or a treat.`}
          {!snack && ` At ${target} kcal there is no snack.`}
        </P>
      </Card>
      <div ref={below} />
    </>
  );
}
