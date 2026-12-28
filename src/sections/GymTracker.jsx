import { useState } from 'react';
import { useCloudSync } from '../hooks/useCloudSync';
import { useDayChecks } from '../hooks/useDayChecks';
import { useToday } from '../hooks/useToday';
import { Card, CheckBox, Count, Facts, Li, P, SmallBtn, Tag, Ul } from '../components/shared';
import { MONO } from '../constants/sections';
import { C } from '../constants/colors';
import { ELBOW_PHASES, elbowBlock, GYM_DAYS, OLDER, SHORT_VERSION, WARMUP } from '../constants/exercises';
import { OLD_PLACES } from '../constants/oldEntries';
import { cardioOn, ELBOW_REVIEW, elbowPhaseOn, phaseOn, planWeek, targetFor, weekday } from '../constants/plan';

const COLOR = '#2563eb';
const dayName = (day) => day.label.split('—')[0].trim();

// The gym day of that date, or the next one
function nextGymDay(date) {
  const from = weekday(date);
  const daysAway = GYM_DAYS.map((d) => (d.weekday - from + 7) % 7);
  return daysAway.indexOf(Math.min(...daysAway));
}

// What an exercise shows until something is saved for it
function startValues(ex, progress = {}) {
  const start = { weight: progress[ex.startFrom]?.weight ?? ex.defaultWeight ?? '', userNotes: '', readyToIncrease: false };
  return ex.sets ? { ...start, reps: ex.reps, sets: ex.sets } : start;
}

const boxed = {
  background: C.inputBg, border: `1px solid ${C.inputBorder}`, borderRadius: 3,
  fontFamily: MONO, outline: 'none', boxSizing: 'border-box',
};

function Stepper({ label, value, onChange, min }) {
  const button = { ...boxed, width: 30, height: 30, fontSize: 16, lineHeight: 1, color: C.textPrimary, cursor: 'pointer', padding: 0 };
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
      <span style={{ fontSize: 11, color: C.textMuted, fontFamily: MONO }}>{label}</span>
      <button type="button" aria-label={`${label} minus`} style={button} onClick={() => onChange(Math.max(value - 1, min))}>−</button>
      <span style={{ fontSize: 18, fontFamily: MONO, minWidth: 24, textAlign: 'center' }}>{value}</span>
      <button type="button" aria-label={`${label} plus`} style={button} onClick={() => onChange(value + 1)}>+</button>
    </div>
  );
}

function ExerciseRow({ ex, target, saved, onChange, checked, onToggle, alsoOn }) {
  return (
    <div style={{ padding: '12px 0', borderBottom: ex.pair ? 'none' : `1px solid ${C.divider}`, opacity: checked ? 0.45 : 1, transition: 'opacity 0.15s' }}>
      <div style={{ fontSize: 12, color: C.checkGreen, fontFamily: MONO, marginBottom: 6 }}>▸ {target}</div>
      <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
        {onToggle && (
          <button type="button" role="checkbox" aria-checked={checked} aria-label={ex.name} onClick={onToggle}
            style={{ background: 'none', border: 'none', padding: 0, cursor: 'pointer' }}>
            <CheckBox checked={checked} />
          </button>
        )}
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 14, textDecoration: checked ? 'line-through' : 'none' }}>{ex.name}</div>
          <div style={{ fontSize: 12, color: C.textMuted, marginTop: 2, lineHeight: 1.5 }}>{ex.notes}</div>
          {ex.swap && <div style={{ fontSize: 12, color: C.textMuted }}>Swap: {ex.swap}</div>}
          {alsoOn && <div style={{ fontSize: 10, fontFamily: MONO, color: COLOR, marginTop: 2 }}>🔗 same numbers as {alsoOn}</div>}

          {(ex.sets || ex.hasWeight) && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px 12px', flexWrap: 'wrap', marginTop: 8 }}>
              {ex.sets && <Stepper label="SETS" value={saved.sets ?? ex.sets} min={1} onChange={(sets) => onChange({ sets })} />}
              {ex.sets && <Stepper label="REPS" value={saved.reps ?? ex.reps} min={0} onChange={(reps) => onChange({ reps })} />}
              {ex.hasWeight && (
                <label style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11, color: C.textMuted, fontFamily: MONO }}>
                  WT
                  <input
                    value={saved.weight ?? ''} placeholder="kg"
                    onChange={(e) => onChange({ weight: e.target.value })}
                    onFocus={(e) => e.target.select()}
                    style={{ ...boxed, width: 76, height: 30, padding: '0 8px', fontSize: 14, color: COLOR }}
                  />
                </label>
              )}
              {ex.sets && (
                <button
                  type="button" onClick={() => onChange({ readyToIncrease: !saved.readyToIncrease })}
                  style={{
                    ...boxed, height: 30, padding: '0 8px', fontSize: 11, cursor: 'pointer',
                    color: saved.readyToIncrease ? C.checkGreen : C.textMuted,
                    borderColor: saved.readyToIncrease ? C.checkGreen : C.inputBorder,
                  }}
                >{saved.readyToIncrease ? '⬆ increase next' : '⬆ flag'}</button>
              )}
            </div>
          )}
          <input
            value={saved.userNotes ?? ''} placeholder="Notes…" aria-label={`Notes for ${ex.name}`}
            onChange={(e) => onChange({ userNotes: e.target.value })}
            style={{ ...boxed, width: '100%', marginTop: 8, padding: '6px 8px', fontSize: 12, color: C.textSecondary }}
          />
        </div>
      </div>
      {ex.pair && <div style={{ fontSize: 11, fontFamily: MONO, color: '#7c3aed', marginTop: 10 }}>+ superset with the next one, then rest</div>}
    </div>
  );
}

function Warmup({ part }) {
  const [open, setOpen] = useState(true);
  return (
    <Card title="⚡ Warm-up, 10 min" color={COLOR} collapsible expanded={open} onToggle={() => setOpen(!open)}>
      {WARMUP.filter((ex) => !ex.only || ex.only === part).map((ex) => (
        <div key={ex.id} style={{ padding: '6px 0', borderBottom: `1px solid ${C.divider}`, lineHeight: 1.5 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, fontSize: 13 }}>
            <span>{ex.name}</span>
            <span style={{ fontSize: 11, color: C.textMuted, fontFamily: MONO, flexShrink: 0 }}>{ex.dose}</span>
          </div>
          <div style={{ color: C.textMuted, fontSize: 12 }}>{ex.notes}</div>
        </div>
      ))}
      <P style={{ margin: '12px 0 0', fontSize: 13 }}>
        Then one light set of the first two exercises. <strong>Between every set: 3-5 chin tucks,</strong> hold 5s.
      </P>
    </Card>
  );
}

function ElbowBlock({ date, row, done }) {
  const [settings, setSettings] = useCloudSync('planSettings');
  const planned = elbowPhaseOn(date);
  const phase = settings.elbowPhase ?? planned;
  const items = elbowBlock(phase);
  // Choosing the planned phase goes back to following the calendar
  const choose = (p) => setSettings((prev) => ({ ...prev, elbowPhase: p === planned ? null : p }));

  return (
    <Card title="Elbow and neck block, 12–15 min" color="#ea580c" action={<Count done={done(items)} total={items.length} />}>
      <P style={{ fontSize: 13 }}>From the doctor's note of 17 December. Pain at 2–3/10 or less, during and for 24 hours after. The sets and weights are a suggestion for your physio to adjust.</P>
      <div style={{ display: 'flex', gap: 6, marginBottom: 6 }}>
        {ELBOW_PHASES.map((p) => (
          <button
            key={p.phase} type="button" aria-pressed={p.phase === phase} onClick={() => choose(p.phase)}
            style={{
              flex: 1, padding: '8px 4px', fontSize: 12, fontFamily: 'inherit', borderRadius: 4, cursor: 'pointer',
              background: p.phase === phase ? '#ea580c14' : C.cardBg,
              border: `1.5px solid ${p.phase === phase ? '#ea580c' : C.cardBorder}`,
              color: p.phase === phase ? '#ea580c' : C.textMuted,
            }}
          >{p.phase}. {p.name}<br /><span style={{ fontSize: 10 }}>{p.dates}</span></button>
        ))}
      </div>
      <div style={{ fontSize: 12, color: C.textMuted, lineHeight: 1.5 }}>
        {phase < planned && 'You are behind the calendar, which is fine. Move on after two sessions in a row at 2/10 or less.'}
        {phase > planned && phase !== 3 && 'You are ahead of the calendar. Go back if pain goes above 3/10.'}
        {phase === 3 && 'Phase 3 is for when your physio agrees.'}
        {phase === planned && date >= ELBOW_REVIEW && 'Twelve weeks done. Ask your physio about phase 3, and about a new scan if the elbow is not clearly better.'}
      </div>
      {items.map((ex) => row(ex, ex.dose))}
    </Card>
  );
}

// Weights and notes from before 30 August, which an earlier update of the app had hidden
function OldEntries({ progress }) {
  const rows = Object.entries(OLD_PLACES).filter(([id]) => progress[id]).map(([id, name]) => {
    const { weight, sets, reps, userNotes } = progress[id];
    return [name, [weight, sets ? `${sets} × ${reps}` : `${reps} reps`, userNotes].filter(Boolean).join(' · ')];
  });
  if (!rows.length) return null;
  return (
    <>
      <P style={{ fontSize: 13, margin: '20px 0 6px' }}><strong>Saved before 30 August.</strong> The list was reordered twice before that date, so a few may belong to another exercise.</P>
      <Facts rows={rows} width={130} />
    </>
  );
}

export default function GymTracker() {
  const today = useToday();
  const [progress, setProgress] = useCloudSync('gymProgress');
  const [checks, toggle, clearChecks] = useDayChecks('gymDayChecks', today);
  const [active, setActive] = useState(() => nextGymDay(today));
  const [showOlder, setShowOlder] = useState(false);

  const day = GYM_DAYS[active];
  const phase = phaseOn(today);
  const cardio = cardioOn(today);
  const done = (exercises) => exercises.filter((ex) => checks[ex.id]).length;

  const change = (ex, patch) => setProgress((prev) => ({
    ...prev, [ex.id]: { ...(prev[ex.id] ?? startValues(ex, prev)), ...patch },
  }));

  const resetDay = () => {
    if (!window.confirm(`Put the weights, sets and reps of ${dayName(day)} back to their starting values? Your notes stay.`)) return;
    setProgress((prev) => ({
      ...prev,
      ...Object.fromEntries(day.exercises.map((ex) => [ex.id, { ...startValues(ex), userNotes: prev[ex.id]?.userNotes ?? '' }])),
    }));
  };

  const row = (ex, target, tickable = true) => (
    <ExerciseRow
      key={ex.id} ex={ex} target={target}
      saved={progress[ex.id] ?? startValues(ex, progress)}
      onChange={(patch) => change(ex, patch)}
      checked={!!checks[ex.id]} onToggle={tickable ? () => toggle(ex.id) : undefined}
      alsoOn={GYM_DAYS.filter((d) => d !== day && d.exercises.some((e) => e.id === ex.id)).map(dayName).join(', ')}
    />
  );

  return (
    <>
      <div style={{ display: 'flex', background: C.cardBg, borderRadius: 4, overflow: 'hidden', border: `1px solid ${C.cardBorder}`, marginBottom: 20 }}>
        {GYM_DAYS.map((d, i) => (
          <button
            key={d.id} type="button" aria-pressed={active === i} onClick={() => setActive(i)}
            style={{
              flex: 1, padding: '10px 2px', background: active === i ? C.accentBg : 'none', border: 'none',
              borderBottom: `2px solid ${active === i ? COLOR : 'transparent'}`,
              color: active === i ? COLOR : C.textMuted, fontSize: 11, fontFamily: MONO, cursor: 'pointer',
            }}
          >{dayName(d)}</button>
        ))}
      </div>

      <Card title={phase.id === 'before' ? phase.name : `Week ${planWeek(today)}: ${phase.name}`} color={COLOR}>
        <P style={{ margin: 0 }}>{phase.gym}</P>
      </Card>

      <Warmup part={day.warmup} />

      <Card title={day.label} color={COLOR} action={
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Count done={done(day.exercises)} total={day.exercises.length} />
          <SmallBtn onClick={clearChecks}>clear ✓</SmallBtn>
        </div>
      }>
        {day.tags.map((t) => <Tag key={t} bg="#f3e8ff">{t}</Tag>)}
        <Tag bg={C.accentBg}>{day.minutes} min</Tag>
        {day.exercises.map((ex) => row(ex, targetFor(ex, today)))}
        <div style={{ marginTop: 14, textAlign: 'right' }}>
          <SmallBtn onClick={resetDay}>reset to starting weights</SmallBtn>
        </div>
      </Card>

      {day.elbow && <ElbowBlock date={today} row={row} done={done} />}

      <Card title="Your rules" color={COLOR}>
        <Ul>
          <Li><strong>“2 left”</strong> means you stop when you could still do 2 more. Lower every weight for about 3 seconds.</Li>
          <Li><strong>Progress:</strong> add reps first. When every set reaches the top number, tap ⬆ and add the smallest plate next time.</Li>
          <Li><strong>Pain:</strong> 0–2/10 go on. 3, or still raised the next day: a third fewer sets. 4 or spreading: stop that exercise.</Li>
          <Li><strong>Arms:</strong> stop 5-10° before the elbows lock, wrists straight. The left arm sets the pace, the right never does more. Stop if it gets cold or tingles.</Li>
          <Li><strong>Strap:</strong> about 2 cm below the elbow crease, firm, for pulling and curling. Too tight if the hand cools or tingles.</Li>
          <Li><strong>Neck:</strong> chin tucked, nothing behind the neck.</Li>
          <Li><strong>Not for now:</strong> Smith machine or barbell on your back, overhead press, deadlifts, ab roller, ski machine.</Li>
        </Ul>
      </Card>

      <Card title="Cardio and bad weeks" color={COLOR}>
        <P><strong>Weeks {cardio.weeks}:</strong> Tuesday and Friday, {cardio.session} on the elliptical at 115–135 bpm.{cardio.extra && ` ${cardio.extra}.`} Walk 25 min on Thursday between classes and {cardio.walk} on Saturday.</P>
        <P><strong>Running:</strong> not yet, as your doctor said. Ask again after four weeks of 45-minute brisk walks with a quiet leg.</P>
        <P style={{ margin: 0 }}><strong>Only two gym days this week?</strong> 45 minutes each: {SHORT_VERSION}</P>
      </Card>

      <Card title="Swaps and earlier exercises" color="#6b7280" collapsible expanded={showOlder} onToggle={() => setShowOlder(!showOlder)}>
        <P style={{ fontSize: 13 }}>Your weights and notes from before are all here.</P>
        {OLDER.map((ex) => row(ex, targetFor(ex, today)))}
        <OldEntries progress={progress} />
      </Card>
    </>
  );
}
