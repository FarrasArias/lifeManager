import { useCloudSync } from '../hooks/useCloudSync';
import { Card, P } from '../components/shared';
import { MONO } from '../constants/sections';
import { C } from '../constants/colors';

const COLOR = '#2563eb';

function todayDate() { return new Date().toISOString().slice(0, 10); }
function todayDayIndex() { return new Date().getDay(); }

const GYM_DAYS = [1, 2, 4, 6];
const GYM_LABELS = { 1: 'Push', 2: 'Legs', 4: 'Pull', 6: 'Hybrid' };
const CARDIO_DAYS = [3, 5];

function isGymDay(dayIdx) { return GYM_DAYS.includes(dayIdx); }
function isCardioDay(dayIdx) { return CARDIO_DAYS.includes(dayIdx); }

function buildSchedule(dayIdx) {
  const gym = isGymDay(dayIdx);
  const cardio = isCardioDay(dayIdx);
  const gymLabel = GYM_LABELS[dayIdx] || '';

  const items = [];

  if (gym) {
    items.push({ id: 'wake', time: '5:45a', label: 'Wake up', detail: 'Half a banana on the way out', icon: '⏰', color: '#d97706' });
    items.push({ id: 'gym', time: '6:00a', label: `Gym — ${gymLabel} (1.5h)`, detail: 'Pre-workout checklist → chin tucks, nerve flossing, warm-up → training', icon: '🏋️', color: '#2563eb', highlight: true });
  } else if (cardio) {
    items.push({ id: 'wake', time: '7:00a', label: 'Wake up', detail: 'Cardio + recovery day', icon: '⏰', color: '#d97706' });
    items.push({ id: 'cardio', time: '7:15a', label: 'Cardio session', detail: '30-45 min walk, bike, or light jog', icon: '🚶', color: '#16a34a' });
  } else {
    items.push({ id: 'wake', time: '7:00a', label: 'Wake up', detail: 'Rest + maintenance day', icon: '⏰', color: '#d97706' });
  }

  items.push({
    id: 'breakfast', time: '7:30a', label: 'Breakfast', icon: '🌅', color: '#d97706',
    detail: 'Toast + avo + walnuts · Oatmeal + strawberries + sesame · Shake (milk, berries, whey, creatine)',
    sups: 'Omega-3, Vitamin D3, K2, Creatine (in shake)',
  });

  items.push({ id: 'class1', time: '9:00a', label: 'Classes block 1', detail: '9:00am – 12:00pm', icon: '📚', color: C.textMuted, passive: true });

  items.push({
    id: 'snack1', time: '~10:30a', label: 'Mini snack (break)', icon: '🥜', color: '#16a34a',
    detail: 'Handful of almonds (~25g) from your bag',
    sups: 'ALA + B12 (empty-ish stomach)',
  });

  items.push({
    id: 'lunch', time: '12:00p', label: 'Lunch', icon: '🍱', color: '#2563eb',
    detail: dayIdx === 0 || dayIdx === 6
      ? 'Weekend: burgers / salmon + mackerel + rice / ramen (max 1x/wk)'
      : 'Weekday: chicken rice bowl (default) or T&T sushi (1-2x/wk)',
  });

  items.push({ id: 'class2', time: '1:00p', label: 'Classes block 2', detail: '1:00pm – 4:00pm', icon: '📚', color: C.textMuted, passive: true });

  items.push({
    id: 'snack2', time: '~4:15p', label: 'Afternoon snack (break)', icon: '🍌', color: '#16a34a',
    detail: gym ? 'Protein bar or banana + almonds' : 'Optional — banana or piece of fruit if hungry',
  });

  items.push({ id: 'class3', time: '5:00p', label: 'Classes block 3', detail: '5:00pm – 8:00pm', icon: '📚', color: C.textMuted, passive: true });

  items.push({
    id: 'dinner', time: '8:15p', label: 'Dinner', icon: '🌙', color: '#7c3aed',
    detail: 'Plain Greek yogurt (200g) + honey + fruit · 2 boiled eggs · handful mixed nuts · grapefruit or orange'
      + (gym ? ' · Gym day: add extra whey shake or yogurt' : ''),
    sups: 'Curcumin (with food) · Magnesium + Pregabalin (before bed)',
  });

  items.push({ id: 'meditate', time: '9:00p', label: 'Meditation — 5 min breath focus', detail: 'Count exhales 1-10, repeat. Mind wanders → notice → restart at 1. See Meditation tab for full instructions.', icon: '🧘', color: '#7c3aed' });
  items.push({ id: 'wind', time: '9:05p', label: 'Wind down', detail: 'No screens ideally. Prep tomorrow\'s banana + lunch container.', icon: '😴', color: '#7c3aed' });
  items.push({ id: 'sleep', time: '9:30p', label: 'Sleep — 8.5h in bed', detail: 'Protein + magnesium working overnight → muscle repair window', icon: '🌜', color: '#7c3aed' });

  return items;
}

function SundayPrepCard({ checks, toggle, dateStr }) {
  const PREP_ITEMS = [
    { id: 'prep_eggs', label: 'Boil 14 eggs', detail: 'Covers all 7 dinners' },
    { id: 'prep_rice', label: 'Rice cooker: big batch', detail: 'Mon–Fri lunches' },
    { id: 'prep_chicken', label: 'Shred rotisserie chicken', detail: 'Half fridge, half freezer bags' },
    { id: 'prep_veggies', label: 'Stir-fry frozen veggies batch', detail: 'Portion into 4-5 containers' },
    { id: 'prep_assemble', label: 'Assemble Mon–Wed lunch containers', detail: 'Rice + chicken + veggies' },
  ];

  const todayChecks = checks[dateStr] || {};
  const done = PREP_ITEMS.filter(i => todayChecks[i.id]).length;

  return (
    <Card title="🧑‍🍳 Sunday Meal Prep (~45 min)" color="#d97706" action={
      <span style={{ fontSize: 11, fontFamily: MONO, color: done === PREP_ITEMS.length ? '#16a34a' : C.textMuted }}>
        {done}/{PREP_ITEMS.length}
      </span>
    }>
      {PREP_ITEMS.map((item, i) => {
        const checked = todayChecks[item.id];
        return (
          <div
            key={item.id}
            onClick={() => toggle(item.id)}
            style={{
              display: 'flex', gap: 10, alignItems: 'flex-start',
              padding: '10px 0', cursor: 'pointer',
              borderBottom: i < PREP_ITEMS.length - 1 ? `1px solid ${C.divider}` : 'none',
              opacity: checked ? 0.45 : 1, transition: 'opacity 0.15s',
            }}
          >
            <div style={{
              width: 20, height: 20, borderRadius: 3, flexShrink: 0, marginTop: 1,
              border: `1.5px solid ${checked ? '#16a34a' : C.inputBorder}`,
              background: checked ? '#16a34a14' : 'transparent',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 12, color: '#16a34a',
            }}>
              {checked ? '✓' : ''}
            </div>
            <div>
              <div style={{ fontSize: 14, color: C.textPrimary, textDecoration: checked ? 'line-through' : 'none' }}>{item.label}</div>
              <div style={{ fontSize: 11, color: C.textMuted, fontFamily: MONO, marginTop: 2 }}>{item.detail}</div>
            </div>
          </div>
        );
      })}
      <div style={{ marginTop: 12, fontSize: 11, color: C.textMuted, fontFamily: MONO }}>
        Wed night: move Thu–Fri frozen chicken to fridge to thaw. Assemble those containers.
      </div>
    </Card>
  );
}

export default function ScheduleTracker() {
  const [checks, setChecks] = useCloudSync('scheduleChecks', {});

  const dateStr = todayDate();
  const dayIdx = todayDayIndex();
  const todayChecks = checks[dateStr] || {};
  const schedule = buildSchedule(dayIdx);

  const totalCheckable = schedule.filter(i => !i.passive).length;
  const doneCount = schedule.filter(i => !i.passive && todayChecks[i.id]).length;

  const toggle = (id) => {
    setChecks(prev => {
      const day = prev[dateStr] || {};
      return { ...prev, [dateStr]: { ...day, [id]: !day[id] } };
    });
  };

  const clearAll = () => {
    setChecks(prev => ({ ...prev, [dateStr]: {} }));
  };

  const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const dayName = dayNames[dayIdx];
  const gym = isGymDay(dayIdx);
  const cardio = isCardioDay(dayIdx);
  const dayType = gym ? `Gym — ${GYM_LABELS[dayIdx]}` : cardio ? 'Cardio + Recovery' : 'Rest + Maintenance';

  return (
    <>
      <Card title="Daily Schedule" color={COLOR} action={
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{
            fontSize: 11, fontFamily: MONO,
            color: doneCount === totalCheckable ? '#16a34a' : C.textMuted,
          }}>
            {doneCount}/{totalCheckable}
          </span>
          <button
            onClick={clearAll}
            style={{
              background: 'none', border: `1px solid ${C.cardBorder}`, color: C.textMuted,
              padding: '3px 10px', fontSize: 11, fontFamily: MONO, borderRadius: 3, cursor: 'pointer',
            }}
          >clear all</button>
        </div>
      }>
        <div style={{
          display: 'flex', justifyContent: 'space-between', alignItems: 'baseline',
          marginBottom: 16, paddingBottom: 12, borderBottom: `1px solid ${C.divider}`,
        }}>
          <div>
            <div style={{ fontSize: 18, fontWeight: 600, color: C.textPrimary }}>{dayName}</div>
            <div style={{ fontSize: 12, fontFamily: MONO, color: COLOR, marginTop: 2 }}>{dayType}</div>
          </div>
          <div style={{ fontSize: 11, fontFamily: MONO, color: C.textMuted }}>{dateStr}</div>
        </div>

        <P>Tick items as you go through your day. Resets daily.</P>

        <div style={{
          display: 'flex', gap: 16, marginBottom: 16, padding: '10px 14px',
          background: C.inputBg, borderRadius: 4, border: `1px solid ${C.divider}`,
          flexWrap: 'wrap',
        }}>
          <div style={{ fontSize: 11, color: C.textMuted, fontFamily: MONO }}>
            🎯 <span style={{ color: C.textPrimary }}>~{gym ? '2,550' : '2,300'} kcal</span>
          </div>
          <div style={{ fontSize: 11, color: C.textMuted, fontFamily: MONO }}>
            🥩 <span style={{ color: C.textPrimary }}>~{gym ? '148' : '135'}g protein</span>
          </div>
          <div style={{ fontSize: 11, color: C.textMuted, fontFamily: MONO }}>
            😴 <span style={{ color: C.textPrimary }}>8.5h sleep</span>
          </div>
        </div>

        {schedule.map((item, i) => {
          const checked = todayChecks[item.id];
          const isPassive = item.passive;

          return (
            <div
              key={item.id}
              onClick={isPassive ? undefined : () => toggle(item.id)}
              style={{
                display: 'flex', gap: 10, alignItems: 'flex-start',
                padding: item.highlight ? '12px 10px' : '10px 0',
                background: item.highlight ? '#eef6ff' : 'transparent',
                borderRadius: item.highlight ? 4 : 0,
                borderBottom: i < schedule.length - 1 ? `1px solid ${C.divider}` : 'none',
                cursor: isPassive ? 'default' : 'pointer',
                opacity: checked ? 0.4 : isPassive ? 0.55 : 1,
                transition: 'opacity 0.15s',
              }}
            >
              {isPassive ? (
                <div style={{ width: 22, flexShrink: 0 }} />
              ) : (
                <div style={{
                  width: 22, height: 22, borderRadius: 3, flexShrink: 0, marginTop: 1,
                  border: `1.5px solid ${checked ? '#16a34a' : C.inputBorder}`,
                  background: checked ? '#16a34a14' : 'transparent',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 13, color: '#16a34a',
                }}>
                  {checked ? '✓' : ''}
                </div>
              )}

              <div style={{
                width: 55, flexShrink: 0, fontSize: 11, fontFamily: MONO,
                color: item.color || C.textMuted, paddingTop: 3,
              }}>
                {item.time}
              </div>

              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{
                  fontSize: 14, color: checked ? C.textMuted : C.textPrimary, fontWeight: 500,
                  textDecoration: checked ? 'line-through' : 'none',
                }}>
                  {item.icon} {item.label}
                </div>
                <div style={{ fontSize: 11, color: C.textMuted, marginTop: 3, lineHeight: 1.5 }}>
                  {item.detail}
                </div>
                {item.sups && (
                  <div style={{
                    fontSize: 11, fontFamily: MONO, color: '#7c3aed',
                    marginTop: 4, lineHeight: 1.4,
                  }}>
                    💊 {item.sups}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </Card>

      {dayIdx === 0 && (
        <SundayPrepCard checks={checks} toggle={toggle} dateStr={dateStr} />
      )}
    </>
  );
}
