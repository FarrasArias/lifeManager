import { useState } from 'react';
import WeekMeals from '../components/WeekMeals';
import { Card, CheckRow, Count, P, SectionTitle, SquareBtn } from '../components/shared';
import { useCloudSync } from '../hooks/useCloudSync';
import { useMealPicks } from '../hooks/useMealPicks';
import { useToday } from '../hooks/useToday';
import { ALL_GROCERIES, GROCERIES, HOUSEHOLD, SUPPLEMENTS } from '../constants/groceries';
import { addDays, PLAN_START } from '../constants/plan';
import { MONO } from '../constants/sections';
import { C } from '../constants/colors';
import { dayMonth } from '../utils/dates';
import { groceriesFor, onList, portionsFor, shopWeek } from '../utils/mealWeek';

const COLOR = '#d97706';
const FOOD = GROCERIES.flatMap((section) => section.items);

// Something at home. Tapping it puts it on the list, or takes it off again.
function HomeRow({ name, detail, out, onToggle }) {
  return (
    <button
      type="button" role="checkbox" aria-checked={out} onClick={onToggle}
      style={{
        display: 'flex', gap: 10, alignItems: 'center', width: '100%', textAlign: 'left', padding: '8px 0',
        background: 'none', border: 'none', borderBottom: `1px solid ${C.divider}`, font: 'inherit', fontSize: 14, color: C.textPrimary, cursor: 'pointer',
      }}
    >
      <span style={{
        width: 22, height: 22, flexShrink: 0, boxSizing: 'border-box', borderRadius: 3, display: 'flex', alignItems: 'center', justifyContent: 'center',
        border: `1.5px solid ${out ? COLOR : C.inputBorder}`, background: out ? '#d9770618' : 'transparent', color: out ? COLOR : C.textMuted, fontSize: 13,
      }}>{out ? '✓' : '+'}</span>
      <span style={{ flex: 1, minWidth: 0 }}>{name}</span>
      <span style={{ fontSize: 11, fontFamily: MONO, color: out ? COLOR : C.textMuted, textAlign: 'right', maxWidth: '45%' }}>{out ? 'on the list' : detail}</span>
    </button>
  );
}

function HomeGroup({ title, items, isOut, renderItem, openAtFirst = false }) {
  const [open, setOpen] = useState(openAtFirst);
  const out = items.filter(isOut).length;
  return (
    <>
      <button
        type="button" aria-expanded={open} onClick={() => setOpen(!open)}
        style={{
          display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', width: '100%', padding: '12px 0', background: 'none', border: 'none',
          borderBottom: `1px solid ${C.divider}`, font: 'inherit', fontSize: 14, fontWeight: 600, color: C.textSecondary, cursor: 'pointer',
        }}
      >
        <span>{title} <span style={{ color: C.textMuted, fontWeight: 400 }}>{open ? '▾' : '▸'}</span></span>
        <span style={{ fontSize: 11, fontFamily: MONO, fontWeight: 400, color: out ? COLOR : C.textMuted }}>{out ? `${out} on the list` : items.length}</span>
      </button>
      {open && items.map(renderItem)}
    </>
  );
}

export default function GrocerySection() {
  const today = useToday();
  const [offset, setOffset] = useState(0);
  const week = addDays(shopWeek(today), offset * 7);
  const [picks, change, reset] = useMealPicks(week);
  const [marks, setMarks] = useCloudSync('groceryChecklist');
  const [allTicks, setTicks] = useCloudSync('groceryBought');

  const need = groceriesFor(picks, week);
  const lean = portionsFor(week).size === 'small';
  const state = (item) => onList(item, need, marks, allTicks[week] ?? {});
  const mark = (item, out) => setMarks((prev) => ({ ...prev, [item.id]: out }));
  const tick = (item, amount) => setTicks((prev) => ({ ...prev, [week]: { ...prev[week], [item.id]: amount } }));

  const toggle = (item) => {
    const { ticked, wanted, amount } = state(item);
    tick(item, ticked ? null : amount);
    mark(item, ticked && !wanted); // bought: at home again · unticked: back on the list
  };

  const isOut = (item) => state(item).listed && !state(item).ticked;
  const toggleAtHome = (item) => {
    mark(item, !isOut(item));
    if (state(item).ticked) tick(item, null);
  };

  const used = (item) => {
    const { amount } = need[item.id] ?? {};
    return amount > 0 ? item.amount(amount) : amount === 0 && 'a little';
  };
  const nameOf = (item) => (lean && item.lean) || item.name;

  const sections = ALL_GROCERIES
    .map((section) => ({ ...section, items: section.items.filter((item) => state(item).listed) }))
    .filter((section) => section.items.length > 0);
  const list = sections.flatMap((section) => section.items);

  const home = {
    isOut,
    renderItem: (item) => <HomeRow key={item.id} name={nameOf(item)} detail={used(item)} out={isOut(item)} onToggle={() => toggleAtHome(item)} />,
  };

  return (
    <>
      <WeekMeals week={week} picks={picks} change={change} reset={reset}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, marginBottom: 14 }}>
          <SquareBtn label="Week before" disabled={week <= PLAN_START} onClick={() => setOffset(offset - 1)}>◀</SquareBtn>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 16, fontWeight: 600 }}>{dayMonth(week)} to {dayMonth(addDays(week, 6))}</div>
            <div style={{ fontSize: 12, color: C.textMuted }}>Saturday to Friday</div>
          </div>
          <SquareBtn label="Week after" onClick={() => setOffset(offset + 1)}>▶</SquareBtn>
        </div>
      </WeekMeals>

      <Card title="To buy" color={COLOR} action={<Count done={list.filter((item) => state(item).ticked).length} total={list.length} />}>
        <P style={{ fontSize: 13.5, margin: 0 }}>Follows the meals above. Tick what is in the cart, or what you already have.</P>
        {sections.map((section) => (
          <div key={section.name}>
            <SectionTitle color={COLOR}>{section.name}</SectionTitle>
            {section.items.map((item) => {
              const { ticked, wanted } = state(item);
              return (
                <CheckRow
                  key={item.id} checked={ticked} onToggle={() => toggle(item)} name={nameOf(item)}
                  right={<span style={{ whiteSpace: 'nowrap' }}>{(item.weekly && used(item)) || item.usual}</span>} rightColor={COLOR}
                  detail={wanted ? need[item.id].meals.join(', ') : marks[item.id] && 'Ran out at home'}
                />
              );
            })}
          </div>
        ))}
      </Card>

      <Card title="Always at home" color="#6b7280">
        <P style={{ fontSize: 13.5, margin: '0 0 4px' }}>What lasts for weeks, and everything this week&apos;s meals don&apos;t use. Tap what has run out and it goes on the list above.</P>
        <HomeGroup {...home} title="Used this week" items={FOOD.filter((item) => !item.weekly && need[item.id])} openAtFirst />
        <HomeGroup {...home} title="Not in this week's meals" items={FOOD.filter((item) => !need[item.id])} />
        <HomeGroup {...home} title={SUPPLEMENTS.name} items={SUPPLEMENTS.items} />
        <HomeGroup {...home} title={HOUSEHOLD.name} items={HOUSEHOLD.items} />
      </Card>

      <Card title="🛒 Shopping strategy" color="#6b7280">
        <div style={{ fontSize: 13, color: C.textSecondary, lineHeight: 1.7 }}>
          <div style={{ marginBottom: 8 }}><strong style={{ color: C.textPrimary }}>Saturday after the gym:</strong> the whole list, so Sunday is only for cooking</div>
          <div style={{ marginBottom: 8 }}><strong style={{ color: C.textPrimary }}>Wednesday, if you need it:</strong> bananas, greens, milk. Untick them and they are back on the list</div>
          <div><strong style={{ color: C.textPrimary }}>Monthly:</strong> rice, oats, whey, nuts, frozen food, sauces, supplements</div>
        </div>
      </Card>
    </>
  );
}
