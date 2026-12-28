import { useState } from 'react';
import WeekMeals from '../components/WeekMeals';
import { Card, CheckRow, Count, P, SectionTitle, SmallBtn, SquareBtn } from '../components/shared';
import { useCloudSync } from '../hooks/useCloudSync';
import { useMealPicks } from '../hooks/useMealPicks';
import { useToday } from '../hooks/useToday';
import { GROCERIES, PERMANENT } from '../constants/groceries';
import { addDays, PLAN_START } from '../constants/plan';
import { MONO } from '../constants/sections';
import { C } from '../constants/colors';
import { dayMonth } from '../utils/dates';
import { groceriesFor, onList, portionsFor, shopWeek } from '../utils/mealWeek';

const COLOR = '#d97706';
const BOX = {
  width: 22, height: 22, flexShrink: 0, boxSizing: 'border-box', borderRadius: 3,
  display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13,
};
const LINE = { display: 'flex', gap: 10, alignItems: 'center', padding: '8px 0', borderBottom: `1px solid ${C.divider}`, fontSize: 14 };

// A food that no meal needs this week: grey, and nothing to tick
function GreyRow({ name }) {
  return (
    <div style={{ ...LINE, color: C.textMuted, opacity: 0.6 }}>
      <span style={{ ...BOX, background: C.divider }} />
      <span style={{ flex: 1, minWidth: 0 }}>{name}</span>
      <span style={{ fontSize: 11, fontFamily: MONO, whiteSpace: 'nowrap' }}>not this week</span>
    </div>
  );
}

function PermanentRow({ item, toBuy, onToggle }) {
  return (
    <button
      type="button" role="checkbox" aria-checked={toBuy} onClick={onToggle}
      style={{ ...LINE, width: '100%', textAlign: 'left', background: 'none', borderWidth: '0 0 1px', font: 'inherit', fontSize: 14, color: C.textPrimary, cursor: 'pointer' }}
    >
      <span style={{ ...BOX, border: `1.5px solid ${toBuy ? COLOR : C.inputBorder}`, background: toBuy ? '#d9770618' : 'transparent', color: COLOR }}>{toBuy && '✓'}</span>
      <span style={{ flex: 1, minWidth: 0 }}>{item.name}</span>
      {toBuy && <span style={{ fontSize: 11, fontFamily: MONO, whiteSpace: 'nowrap', color: COLOR }}>{['to buy', item.usual].filter(Boolean).join(': ')}</span>}
    </button>
  );
}

function PermanentGroup({ group, isToBuy, openAtFirst, children }) {
  const [open, setOpen] = useState(openAtFirst);
  const n = group.items.filter(isToBuy).length;
  return (
    <>
      <button
        type="button" aria-expanded={open} onClick={() => setOpen(!open)}
        style={{ ...LINE, justifyContent: 'space-between', width: '100%', padding: '12px 0', background: 'none', borderWidth: '0 0 1px', font: 'inherit', fontSize: 14, fontWeight: 600, color: C.textSecondary, cursor: 'pointer' }}
      >
        <span>{group.name} <span style={{ color: C.textMuted, fontWeight: 400 }}>{open ? '▾' : '▸'}</span></span>
        <span style={{ fontSize: 11, fontFamily: MONO, fontWeight: 400, color: n ? COLOR : C.textMuted }}>{n ? `${n} to buy` : group.items.length}</span>
      </button>
      {open && group.items.map(children)}
    </>
  );
}

export default function GrocerySection() {
  const today = useToday();
  const [offset, setOffset] = useState(0);
  const week = addDays(shopWeek(today), offset * 7);
  const [picks, change, reset] = useMealPicks(week);
  const [ticks, setTicks] = useCloudSync('groceryBought');
  const [marks, setMarks] = useCloudSync('groceryChecklist');

  // The week's list: the meals decide what is on it
  const need = groceriesFor(picks, week);
  const lean = portionsFor(week).size === 'small';
  const sections = GROCERIES.map((section) => {
    const rows = section.items.map((item) => ({ item, name: (lean && item.lean) || item.name, ...onList(item, need, ticks, week) }));
    return { name: section.name, needed: rows.filter((row) => row.needed), grey: rows.filter((row) => !row.needed) };
  });
  const list = sections.flatMap((section) => section.needed);
  const toggle = ({ item, ticked }) => setTicks((prev) => ({
    ...prev, [week]: { ...prev[week], [item.id]: ticked ? null : need[item.id].amount },
  }));

  // The permanent list: only what is marked by hand
  const isToBuy = (item) => marks[item.id] === true;
  const marked = PERMANENT.flatMap((group) => group.items).filter(isToBuy);
  const mark = (items, on) => setMarks((prev) => ({ ...prev, ...Object.fromEntries(items.map((item) => [item.id, on])) }));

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

      <Card title="To buy for these meals" color={COLOR} action={<Count done={list.filter((row) => row.ticked).length} total={list.length} />}>
        <P style={{ fontSize: 13.5, margin: 0 }}>
          Tick what is in the cart or already at home. What these meals don&apos;t need is grey. Things that last, like rice and sauces, stay ticked the next week: untick them when they run out.
        </P>
        {sections.map((section) => (
          <div key={section.name}>
            <SectionTitle color={COLOR}>{section.name}</SectionTitle>
            {section.needed.map((row) => (
              <CheckRow
                key={row.item.id} checked={row.ticked} onToggle={() => toggle(row)} name={row.name} detail={need[row.item.id].meals.join(', ')}
                right={<span style={{ whiteSpace: 'nowrap' }}>{row.item.amount(need[row.item.id].amount)}</span>} rightColor={COLOR}
              />
            ))}
            {section.grey.map((row) => <GreyRow key={row.item.id} name={row.name} />)}
          </div>
        ))}
      </Card>

      <Card title="Permanent list" color="#6b7280">
        <P style={{ fontSize: 13.5, margin: '0 0 4px' }}>Always here, whatever you cook. Tap what you need to buy, and tap it again once you have it.</P>
        {marked.length > 0 && (
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, padding: '8px 0', fontSize: 13.5, color: COLOR }}>
            <span><strong>To buy:</strong> {marked.map((item) => item.name).join(', ')}</span>
            <SmallBtn onClick={() => mark(marked, false)}>all bought</SmallBtn>
          </div>
        )}
        {PERMANENT.map((group, i) => (
          <PermanentGroup key={group.name} group={group} isToBuy={isToBuy} openAtFirst={i === 0}>
            {(item) => <PermanentRow key={item.id} item={item} toBuy={isToBuy(item)} onToggle={() => mark([item], !isToBuy(item))} />}
          </PermanentGroup>
        ))}
      </Card>

      <Card title="🛒 Shopping strategy" color="#6b7280">
        <div style={{ fontSize: 13, color: C.textSecondary, lineHeight: 1.7 }}>
          <div style={{ marginBottom: 8 }}><strong style={{ color: C.textPrimary }}>Saturday after the gym:</strong> the whole list, so Sunday is only for cooking</div>
          <div style={{ marginBottom: 8 }}><strong style={{ color: C.textPrimary }}>Wednesday, if you need it:</strong> bananas, greens, milk. Untick them and they are back on the list</div>
          <div><strong style={{ color: C.textPrimary }}>Once a month:</strong> look at rice, oats, whey, nuts, sauces and supplements, and untick or mark what is running out</div>
        </div>
      </Card>
    </>
  );
}
