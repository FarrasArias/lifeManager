import { useState } from 'react';
import SundayPrep from '../components/SundayPrep';
import { Card, CheckBox, Count, P, SmallBtn } from '../components/shared';
import { useDayChecks } from '../hooks/useDayChecks';
import { useMealPicks } from '../hooks/useMealPicks';
import { useToday } from '../hooks/useToday';
import { buildDay } from '../constants/daySchedule';
import { addDays, foodOn, lightsOutOn, phaseOn, planWeek, TERM_END, WEEK, weekday } from '../constants/plan';
import { MONO } from '../constants/sections';
import { C } from '../constants/colors';
import { foodWeek } from '../utils/mealWeek';

const COLOR = '#2563eb';

function Item({ item, checked, onToggle }) {
  return (
    <div
      role={onToggle && 'checkbox'} aria-checked={onToggle && !!checked} onClick={onToggle}
      style={{
        display: 'flex', gap: 10, alignItems: 'flex-start',
        padding: item.highlight ? '12px 10px' : '10px 0', borderRadius: item.highlight ? 4 : 0,
        background: item.highlight ? C.accentBg : 'transparent',
        borderBottom: `1px solid ${C.divider}`, cursor: onToggle ? 'pointer' : 'default',
        opacity: checked ? 0.4 : item.passive ? 0.6 : 1, transition: 'opacity 0.15s',
      }}
    >
      {onToggle ? <CheckBox checked={checked} /> : <div style={{ width: 22, flexShrink: 0 }} />}
      <div style={{ width: 42, flexShrink: 0, fontSize: 12, fontFamily: MONO, color: item.color || C.textMuted, paddingTop: 2 }}>{item.time}</div>
      <div style={{ flex: 1, minWidth: 0, lineHeight: 1.5 }}>
        <div style={{ fontSize: 14, fontWeight: 500, textDecoration: checked ? 'line-through' : 'none' }}>{item.icon} {item.label}</div>
        {item.detail && <div style={{ fontSize: 12, color: C.textMuted, marginTop: 2 }}>{item.detail}</div>}
        {item.sups && <div style={{ fontSize: 12, color: '#7c3aed', marginTop: 2 }}>💊 {item.sups}</div>}
      </div>
    </div>
  );
}

export default function ScheduleTracker() {
  const today = useToday();
  const [offset, setOffset] = useState(0);
  const date = addDays(today, offset);
  const [checks, toggle, clear] = useDayChecks('scheduleChecks', today);
  const [picks] = useMealPicks(foodWeek(date));
  const items = buildDay(date, picks);
  const tickable = items.filter((item) => !item.passive);
  const isToday = offset === 0;
  const phase = phaseOn(date);
  const food = foodOn(date);
  const day = WEEK[weekday(date)];

  return (
    <>
      <Card title="Daily Schedule" color={COLOR} action={isToday
        ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Count done={tickable.filter((item) => checks[item.id]).length} total={tickable.length} />
            <SmallBtn onClick={clear}>clear all</SmallBtn>
          </div>
        )
        : <SmallBtn onClick={() => setOffset(0)}>back to today</SmallBtn>
      }>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, marginBottom: 14 }}>
          <SmallBtn title="Day before" onClick={() => setOffset(offset - 1)}>◀</SmallBtn>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 18, fontWeight: 600 }}>{day.name}: {day.title}</div>
            <div style={{ fontSize: 12, fontFamily: MONO, color: C.textMuted }}>
              {date} · {phase.id === 'before' ? 'plan starts 2 January' : `week ${planWeek(date)}, ${phase.name.toLowerCase()}`}
            </div>
          </div>
          <SmallBtn title="Day after" onClick={() => setOffset(offset + 1)}>▶</SmallBtn>
        </div>

        <div style={{
          display: 'flex', gap: '4px 16px', flexWrap: 'wrap', padding: '10px 14px', marginBottom: 10,
          background: C.inputBg, borderRadius: 4, border: `1px solid ${C.divider}`, fontSize: 12, fontFamily: MONO,
        }}>
          <span>🎯 {food.kcal.toLocaleString('en-US')} kcal</span>
          <span>🥩 {food.protein} protein</span>
          <span>😴 lights out {lightsOutOn(date)}</span>
        </div>

        {items.map((item) => (
          <Item key={item.id} item={item} checked={isToday && checks[item.id]} onToggle={isToday && !item.passive ? () => toggle(item.id) : undefined} />
        ))}
        <P style={{ fontSize: 12.5, margin: '12px 0 0' }}>
          Guitar fits anywhere: 15–20 min with the strap on.{date > TERM_END && ' The class hours after 26 February are not in here yet.'}
        </P>
      </Card>

      {isToday && weekday(today) === 0 && <SundayPrep />}
    </>
  );
}
