import { useCloudSync } from '../hooks/useCloudSync';
import { Card, P, Ul, Li } from '../components/shared';
import { MONO } from '../constants/sections';
import { C } from '../constants/colors';

function todayDate() { return new Date().toISOString().slice(0, 10); }

const WATER_TARGET = 10; // glasses (~3L)

function WaterTracker() {
  const [water, setWater] = useCloudSync('waterTracker', {});
  const dateStr = todayDate();
  const count = water[dateStr] || 0;
  const pct = Math.min((count / WATER_TARGET) * 100, 100);

  const add = () => setWater(prev => ({ ...prev, [dateStr]: (prev[dateStr] || 0) + 1 }));
  const remove = () => setWater(prev => ({ ...prev, [dateStr]: Math.max((prev[dateStr] || 0) - 1, 0) }));
  const reset = () => setWater(prev => ({ ...prev, [dateStr]: 0 }));

  return (
    <Card title="💧 Water Intake" color="#2563eb" action={
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <span style={{
          fontSize: 11, fontFamily: MONO,
          color: count >= WATER_TARGET ? '#16a34a' : C.textMuted,
        }}>
          {count}/{WATER_TARGET} glasses
        </span>
        <button onClick={reset} style={{
          background: 'none', border: `1px solid ${C.cardBorder}`, color: C.textMuted,
          padding: '2px 8px', fontSize: 10, fontFamily: MONO, borderRadius: 3, cursor: 'pointer',
        }}>reset</button>
      </div>
    }>
      <P>Target: ~3–3.5L per day (10 glasses). Tap + each time you finish a glass. Resets daily.</P>

      {/* Progress bar */}
      <div style={{
        height: 8, background: C.inputBg, borderRadius: 4, overflow: 'hidden', marginBottom: 12,
      }}>
        <div style={{
          height: '100%', width: `${pct}%`, borderRadius: 4,
          background: count >= WATER_TARGET ? '#16a34a' : '#2563eb',
          transition: 'width 0.3s, background 0.3s',
        }} />
      </div>

      {/* Glass circles */}
      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'center', marginBottom: 12 }}>
        {Array.from({ length: WATER_TARGET }, (_, i) => (
          <div key={i} style={{
            width: 32, height: 32, borderRadius: '50%',
            border: `1.5px solid ${i < count ? '#2563eb' : C.cardBorder}`,
            background: i < count ? '#2563eb14' : 'transparent',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 13, color: i < count ? '#2563eb' : C.textMuted,
            transition: 'all 0.15s',
          }}>
            {i < count ? '💧' : i + 1}
          </div>
        ))}
      </div>

      {/* Buttons */}
      <div style={{ display: 'flex', gap: 8 }}>
        <button onClick={add} style={{
          background: '#2563eb', color: '#ffffff', border: 'none',
          padding: '8px 20px', fontSize: 14, fontFamily: MONO, borderRadius: 4,
          cursor: 'pointer', fontWeight: 600,
        }}>+ glass</button>
        <button onClick={remove} style={{
          background: 'none', border: `1px solid ${C.cardBorder}`, color: C.textSecondary,
          padding: '8px 16px', fontSize: 14, fontFamily: MONO, borderRadius: 4, cursor: 'pointer',
        }}>−</button>
      </div>
    </Card>
  );
}

export default function Overview() {
  return (
    <>
      {/* Water tracker at the very top — always visible */}
      <WaterTracker />

      <Card title="The Goal" color="#5a7a9c">
        <P><strong>Recover fully from spinal conditions</strong> and <strong>get ripped in the process.</strong> Not through crash diets or extreme routines — through sustainable daily habits that compound over months.</P>
        <div style={{
          display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 8,
        }}>
          {[
            { label: 'Body fat', from: '16%', to: '~13%', time: '6-8 months' },
            { label: 'Muscle', from: '57.1 kg', to: '~58-59 kg', time: 'while cutting fat' },
            { label: 'Calories', from: 'untracked', to: '~2,500/day', time: 'gym days +100' },
            { label: 'Protein', from: 'inconsistent', to: '~145g/day', time: '4 feedings' },
          ].map((g, i) => (
            <div key={i} style={{
              flex: '1 1 140px', padding: '10px 14px', background: C.inputBg,
              borderRadius: 4, border: `1px solid ${C.divider}`,
            }}>
              <div style={{ fontSize: 11, color: C.textMuted, fontFamily: MONO, marginBottom: 4 }}>{g.label}</div>
              <div style={{ fontSize: 14, color: C.textPrimary, fontWeight: 500 }}>{g.from} → {g.to}</div>
              <div style={{ fontSize: 11, color: C.textMuted }}>{g.time}</div>
            </div>
          ))}
        </div>
      </Card>

      <Card title="The Strategy" color="#5a7a9c">
        <P>Body recomposition through controlled nutrition + strength training, while prioritizing spinal recovery and nerve healing.</P>
        <Ul>
          <Li><strong>Training:</strong> 4 gym days (Push/Legs/Pull/Hybrid) + 2 cardio days + 1 rest. Moderate loads, 8-15 reps, RIR 2-3. Protect spine, rebuild paraspinals.</Li>
          <Li><strong>Nutrition:</strong> ~2,500 kcal with ~145g protein spread across 4 feedings. Anti-inflammatory foods prioritized (omega-3, turmeric, berries). Slight surplus on gym days, slight deficit on rest days.</Li>
          <Li><strong>Recovery:</strong> 8.5h in bed, daily physio rotation (neck/core/legs alternating), 11 targeted supplements linked to MRI findings.</Li>
          <Li><strong>Schedule:</strong> 6am gym → 7:30 breakfast → classes → snacks in breaks → 8:15pm dinner → 9:30pm sleep. Everything has a slot.</Li>
        </Ul>
      </Card>

      <Card title="Key Rules" color="#5a7a9c">
        <Ul>
          <Li><strong>Pain rule:</strong> If any exercise causes pain above 3/10 during or 24h after, drop weight 20% and hold for 2 weeks. If it still hurts, replace the movement.</Li>
          <Li><strong>Progressive overload:</strong> Add 1 rep per week max. Hit top of rep range for all sets → increase weight by smallest increment, drop reps back down.</Li>
          <Li><strong>No-skip rule:</strong> Chin tucks, nerve flossing, and warm-up are mandatory before every session. Your cervical and lumbar spine depend on it.</Li>
          <Li><strong>Consistency beats intensity:</strong> 4 decent sessions/week for 52 weeks beats 6 hardcore sessions for 8 weeks then injury.</Li>
          <Li><strong>Water:</strong> 3–3.5L per day (~10 glasses). Discs are 80% water — hydration directly affects disc health and nerve function.</Li>
        </Ul>
      </Card>

      <Card title="Weekly Rhythm" color="#5a7a9c">
        <div style={{ fontSize: 13, color: C.textSecondary, lineHeight: 1.8 }}>
          {[
            { day: 'Mon', label: 'Gym Push', physio: 'Neck + Legs', color: '#2563eb' },
            { day: 'Tue', label: 'Gym Legs', physio: 'Core', color: '#2563eb' },
            { day: 'Wed', label: 'Cardio + Recovery', physio: 'Neck + Legs', color: '#16a34a' },
            { day: 'Thu', label: 'Gym Pull', physio: 'Core', color: '#2563eb' },
            { day: 'Fri', label: 'Cardio + Recovery', physio: 'Neck + Legs', color: '#16a34a' },
            { day: 'Sat', label: 'Gym Hybrid', physio: 'Core', color: '#2563eb' },
            { day: 'Sun', label: 'Rest + Meal Prep', physio: 'Neck + Legs', color: '#8a8880' },
          ].map((d, i) => (
            <div key={i} style={{
              display: 'flex', alignItems: 'center', gap: 12,
              padding: '6px 0', borderBottom: i < 6 ? `1px solid ${C.divider}` : 'none',
            }}>
              <span style={{ fontFamily: MONO, fontSize: 12, color: d.color, minWidth: 32, fontWeight: 600 }}>{d.day}</span>
              <span style={{ flex: 1, color: C.textPrimary }}>{d.label}</span>
              <span style={{ fontSize: 11, fontFamily: MONO, color: C.textMuted }}>{d.physio}</span>
            </div>
          ))}
        </div>
      </Card>
    </>
  );
}
