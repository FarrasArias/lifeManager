import { useCloudSync } from '../hooks/useCloudSync';
import { Card, P } from '../components/shared';
import { MONO } from '../constants/sections';
import { C } from '../constants/colors';

const COLOR = '#7c3aed';

function todayDate() { return new Date().toISOString().slice(0, 10); }

const SCHEDULE = [
  {
    time: '☀️ Morning (with breakfast)',
    items: [
      { id: 'omega3',  name: 'Omega-3 (NutraSea HP)',     dose: '2 softgels',  why: 'Disc inflammation (Modic 1) — EPA fights endplate inflammation + nerve myelin repair' },
      { id: 'vitd',    name: 'Vitamin D3',                 dose: '2,500 IU',    why: 'Bone health — disc repair, vertebral strength. Deficiency worsens Modic changes' },
      { id: 'k2',      name: 'Vitamin K2 MK-7 (Naka)',     dose: '100mcg',      why: 'Calcium → bones — directs calcium to vertebrae/facet joints, not arteries. Partners with D3' },
      { id: 'creat',   name: 'Creatine',                   dose: '5g (scoop)',  why: 'Muscle rebuilding — MRI showed thinned paraspinals + psoas with fatty infiltration' },
    ],
  },
  {
    time: '🕐 Mid-morning (empty stomach)',
    items: [
      { id: 'ala',     name: 'Alpha Lipoic Acid',          dose: '600mg',       why: 'Nerve repair (left arm) — improves blood flow to compressed nerves. Studied for radiculopathy' },
      { id: 'b12',     name: 'B12 methylcobalamin',         dose: '1,000mcg',    why: 'Nerve myelin (left arm + lumbar) — repairs insulation around damaged nerves. Radial/ulnar + root contact' },
    ],
  },
  {
    time: '🍽️ With dinner',
    items: [
      { id: 'curc',    name: 'Curcumin + piperine',         dose: '500mg',       why: 'Joint inflammation (facet joints) — blocks NF-κB pathway. Targets facet hypertrophy + synovitis' },
    ],
  },
  {
    time: '🌙 Before bed',
    items: [
      { id: 'mag',     name: 'Magnesium glycinate',         dose: '300-400mg',   why: 'Muscle relaxation + sleep — reduces spasms in paraspinal muscles. Helps pregabalin work better' },
      { id: 'preg',    name: 'Pregabalin',                  dose: 'As prescribed', why: 'Nerve pain management — dampens pain signals from compressed/irritated nerves' },
    ],
  },
  {
    time: '🏋️ Post-workout (gym days)',
    items: [
      { id: 'whey',    name: 'Whey protein',                dose: '25-40g',      why: 'Muscle repair — rebuilding paraspinals + psoas. Aim 1.6-2.2g/kg bodyweight total daily' },
    ],
  },
];

const ALL_IDS = SCHEDULE.flatMap(g => g.items.map(i => i.id));

export default function SupplementTracker() {
  const [checks, setChecks] = useCloudSync('supplementChecks', {});

  const dateStr = todayDate();
  const todayChecks = checks[dateStr] || {};
  const doneCount = ALL_IDS.filter(id => todayChecks[id]).length;

  const toggle = (id) => {
    setChecks(prev => {
      const day = prev[dateStr] || {};
      return { ...prev, [dateStr]: { ...day, [id]: !day[id] } };
    });
  };

  const clearAll = () => {
    setChecks(prev => ({ ...prev, [dateStr]: {} }));
  };

  return (
    <>
      <Card title="Daily Supplements" color={COLOR} action={
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{
            fontSize: 11, fontFamily: MONO,
            color: doneCount === ALL_IDS.length ? '#16a34a' : C.textMuted,
          }}>
            {doneCount}/{ALL_IDS.length}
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
        <P>Tap each supplement as you take it. Resets daily. Every item maps to something on your MRI or nerve symptoms.</P>
      </Card>

      {SCHEDULE.map(group => (
        <Card key={group.time} title={group.time} color={COLOR}>
          {group.items.map((item, i) => {
            const done = todayChecks[item.id];
            return (
              <div
                key={item.id}
                onClick={() => toggle(item.id)}
                style={{
                  display: 'flex', gap: 10, alignItems: 'flex-start',
                  padding: '10px 0',
                  borderBottom: i < group.items.length - 1 ? `1px solid ${C.divider}` : 'none',
                  cursor: 'pointer', opacity: done ? 0.45 : 1,
                  transition: 'opacity 0.15s',
                }}
              >
                <div style={{
                  width: 22, height: 22, borderRadius: 3, flexShrink: 0, marginTop: 1,
                  border: `1.5px solid ${done ? '#16a34a' : C.inputBorder}`,
                  background: done ? '#16a34a14' : 'transparent',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 13, color: '#16a34a',
                }}>
                  {done ? '✓' : ''}
                </div>

                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{
                    display: 'flex', justifyContent: 'space-between', alignItems: 'baseline',
                    gap: 8, flexWrap: 'wrap',
                  }}>
                    <span style={{
                      fontSize: 14, color: C.textPrimary, fontWeight: 500,
                      textDecoration: done ? 'line-through' : 'none',
                    }}>
                      {item.name}
                    </span>
                    <span style={{
                      fontSize: 11, fontFamily: MONO, color: COLOR,
                      flexShrink: 0,
                    }}>
                      {item.dose}
                    </span>
                  </div>
                  <div style={{
                    fontSize: 11, color: C.textMuted, fontFamily: MONO,
                    marginTop: 3, lineHeight: 1.4,
                  }}>
                    🎯 {item.why}
                  </div>
                </div>
              </div>
            );
          })}
        </Card>
      ))}
    </>
  );
}
