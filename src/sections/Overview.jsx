import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { downloadCopy } from '../hooks/backup';
import { useCloudSync } from '../hooks/useCloudSync';
import { useToday } from '../hooks/useToday';
import { Btn, Card, Facts, Li, P, Ul } from '../components/shared';
import { MONO } from '../constants/sections';
import { C } from '../constants/colors';
import { classesOn, foodOn, lightsOutOn, phaseOn, PHASE_TABLE, planWeek, WEEK, WEEK_ORDER, weekday } from '../constants/plan';

const COLOR = '#5a7a9c';
const WATER_TARGET = 10; // glasses of 250 ml

function WaterTracker({ today }) {
  const [water, setWater] = useCloudSync('waterTracker');
  const count = water[today] || 0;
  const pct = Math.min((count / WATER_TARGET) * 100, 100);
  const change = (by) => setWater((prev) => ({ ...prev, [today]: Math.max((prev[today] || 0) + by, 0) }));

  return (
    <Card title="💧 Water" color="#2563eb" action={
      <span style={{ fontSize: 11, fontFamily: MONO, color: count >= WATER_TARGET ? C.checkGreen : C.textMuted }}>
        {count}/{WATER_TARGET} glasses
      </span>
    }>
      <P>10 glasses of 250 ml, about 2.5 L. Food brings the rest. The two glasses with psyllium count.</P>
      <div style={{ height: 8, background: C.inputBg, borderRadius: 4, overflow: 'hidden', marginBottom: 12 }}>
        <div style={{
          height: '100%', width: `${pct}%`, borderRadius: 4,
          background: count >= WATER_TARGET ? C.checkGreen : '#2563eb',
          transition: 'width 0.3s, background 0.3s',
        }} />
      </div>
      <div style={{ display: 'flex', gap: 8 }}>
        <button onClick={() => change(1)} style={{
          background: '#2563eb', color: C.textOnAccent, border: 'none',
          padding: '8px 20px', fontSize: 14, fontFamily: MONO, borderRadius: 4, cursor: 'pointer', fontWeight: 600,
        }}>+ glass</button>
        <Btn onClick={() => change(-1)}>−</Btn>
      </div>
    </Card>
  );
}

function Today({ today }) {
  const day = WEEK[weekday(today)];
  const phase = phaseOn(today);
  const food = foodOn(today);
  const classes = classesOn(today);
  return (
    <Card title={`Today: ${day.title}`} color={COLOR}>
      <P>{phase.id === 'before' ? phase.gym : `Week ${planWeek(today)}, ${phase.name.toLowerCase()}. ${day.does}.`}</P>
      <Facts rows={[
        ['Classes', classes.length ? classes.map((c) => `${c.start}–${c.end}`).join(', ') : 'none'],
        ['Food', `${food.kcal.toLocaleString('en-US')} kcal, ${food.protein} protein`],
        ['Lights out', lightsOutOn(today)],
      ]} />
    </Card>
  );
}

function SaveCopy() {
  const { user } = useAuth();
  const [state, setState] = useState('');
  const save = async () => {
    setState('Reading…');
    try {
      await downloadCopy(user.uid);
      setState('Saved to your downloads.');
    } catch {
      setState('That needs an internet connection. Try again later.');
    }
  };
  return (
    <Card title="Your data" color={COLOR}>
      <P>Everything you log is saved on this device first and then sent to the cloud, also when you train without a signal. Want your own copy? This saves weights, notes and ticks in one file.</P>
      <Btn onClick={save}>Save a copy</Btn>
      {state && <span style={{ fontSize: 13, color: C.textMuted, marginLeft: 12 }}>{state}</span>}
    </Card>
  );
}

export default function Overview() {
  const today = useToday();
  const phase = phaseOn(today);

  return (
    <>
      <WaterTracker today={today} />
      <Today today={today} />

      <Card title="The plan until summer" color={COLOR}>
        <P>In this order: calm the elbow and the hand nerves, keep the back and leg improving, and build muscle inside those limits.</P>
        {PHASE_TABLE.map((p) => (
          <div key={p.id} style={{
            padding: '10px 12px', marginBottom: 8, borderRadius: 4, fontSize: 13, lineHeight: 1.5, color: C.textSecondary,
            background: p.id === phase.id ? C.accentBg : C.inputBg, border: `1px solid ${p.id === phase.id ? '#2563eb' : C.divider}`,
          }}>
            <div><strong style={{ color: C.textPrimary }}>{p.name}</strong> · {p.dates}</div>
            <div>Gym: {p.gym}</div>
            <div>Elbow: {p.elbow}</div>
            <div>Food: {p.food}</div>
          </div>
        ))}
      </Card>

      <Card title="Your week" color={COLOR}>
        {WEEK_ORDER.map((d) => (
          <div key={d} style={{ display: 'flex', gap: 12, padding: '7px 0', borderBottom: `1px solid ${C.divider}`, fontSize: 13, lineHeight: 1.5 }}>
            <span style={{ width: 32, flexShrink: 0, fontFamily: MONO, fontWeight: 600, color: WEEK[d].gym ? '#2563eb' : C.checkGreen }}>{WEEK[d].name.slice(0, 3)}</span>
            <span><strong>{WEEK[d].title}</strong><br /><span style={{ color: C.textMuted }}>{WEEK[d].does}</span></span>
          </div>
        ))}
        <P style={{ fontSize: 13, margin: '12px 0 0' }}>Every day: morning set, evening set and a short break for every hour you sit.</P>
      </Card>

      <Card title="Key rules" color={COLOR}>
        <Ul>
          <Li><strong>Pain:</strong> 3/10 at most, during training and for 24 hours after. Four or more, or spreading: stop that exercise.</Li>
          <Li><strong>Bad week:</strong> keep the weights and cut the sets. One session a week with the same weights holds your muscle.</Li>
          <Li><strong>Glides and chin tucks:</strong> the part you never skip. The short daily minimum is 4 minutes: glides and the two forearm stretches.</Li>
          <Li><strong>One change at a time:</strong> so you know what helped or hurt.</Li>
        </Ul>
      </Card>

      <Card title="First Saturday of the month, 10 minutes" color={COLOR}>
        <Facts width={130} rows={[
          ['Weight', 'Average of the last 7 days'],
          ['Waist and photos', 'At the navel, three photos in the same light. The body fat on your scale only follows your weight, so ignore it'],
          ['Worst pain', 'Elbow, leg and low back in the Daily Tracker'],
          ['Side plank', 'Time on the weaker side'],
          ['Sessions', 'Done out of planned. Under 3 a week for a month, we shrink the plan'],
        ]} />
      </Card>

      <SaveCopy />
    </>
  );
}
