import { useState } from 'react';
import { Card, P, Ul, Li, SectionTitle } from '../components/shared';
import { MONO } from '../constants/sections';
import { C } from '../constants/colors';

const COLOR = '#b45309';

const PRE_WARMUP = [
  { name: 'Chin tucks', detail: '5 reps, hold 5s each — counteracts forward-head tendency of guitar playing', time: '30s' },
  { name: 'Shoulder rolls', detail: '10 forward, 10 backward — loosen upper traps before holding the instrument', time: '30s' },
  { name: 'Wrist circles', detail: '10 each direction, each hand — mobilize wrist joint gently', time: '30s' },
  { name: 'Finger extensions', detail: 'Spread all fingers wide, hold 3s, release. 10 reps — counteracts flexor dominance from gripping', time: '20s' },
  { name: 'Prayer stretch + reverse prayer', detail: 'Palms together in front of chest, press down gently (10s). Then backs of hands together, press up (10s) — wrist flexor/extensor balance', time: '20s' },
  { name: 'Spider walk on fretboard', detail: 'Chromatic 1-2-3-4 on each string, slow. Focus on minimal pressure — just enough to sound the note. Both hands relaxed', time: '1.5 min' },
];

const MID_BREAK = [
  { name: 'Stand up + shoulder rolls', detail: '5 each direction. Let gravity decompress your spine' },
  { name: 'Wrist extension stretch', detail: 'Arm out, palm up, pull fingers back with other hand. 10s each side' },
  { name: 'Chin tuck', detail: '3 reps, 5s hold — reset cervical position' },
  { name: 'Shake out hands', detail: 'Let hands hang loose, shake gently for 10s' },
];

const POST_COOLDOWN = [
  { name: 'Wrist extension stretch', detail: '15s each hand — counteract flexor tension from fretting' },
  { name: 'Finger extension stretch', detail: 'Spread fingers, hold 10s. Then pull each finger back gently, 5s each' },
  { name: 'Neck stretches', detail: 'Ear to shoulder, hold 10s each side. No forcing — just gravity' },
  { name: 'Chin tucks', detail: '5 reps, 5s hold — final cervical reset' },
  { name: 'Forearm massage', detail: 'Use thumb of opposite hand to massage inner forearm (flexors) for 30s each side. Release any tension' },
];

// Starting date: Monday Sep 1, 2026
const PHASES = [
  {
    phase: 'Week 1–2',
    dates: 'Sep 1 – Sep 14',
    label: 'Reintroduction',
    color: '#16a34a',
    changes: [
      '10–15 minutes per session, 3–4x per week',
      'Open chords only (C, G, Am, Em, D) — no barre chords',
      'Easy fingerpicking patterns (Travis picking, arpeggios)',
      'Focus on posture setup — classical position, spine neutral',
      'Warm-up + cool-down every session (see exercises below)',
      'Monitor: ANY tingling/numbness in left arm → stop immediately',
    ],
    schedule: '✅ Starting Sep 1',
  },
  {
    phase: 'Week 3–4',
    dates: 'Sep 15 – Sep 28',
    label: 'Building Duration',
    color: '#2563eb',
    changes: [
      'Extend to 15–20 minutes per session',
      'Add chord transitions (songs with 3-4 chords)',
      'Start simple strumming patterns',
      'Add 15-min mid-session break (stand, stretch, chin tucks)',
      'Begin basic scales (pentatonic) — slow, relaxed grip',
    ],
    schedule: '🔲 Extend session time, add break routine',
  },
  {
    phase: 'Week 5–8',
    dates: 'Sep 29 – Oct 26',
    label: 'Technique Expansion',
    color: '#d97706',
    changes: [
      'Extend to 20–25 minutes per session',
      'Introduce barre chords (F, Bm) — monitor left hand grip pressure',
      'If barre chords cause tingling: drop them, work on partial barres instead',
      'Can add a second daily session (morning + evening), keep each one short',
      'Start working on songs you actually want to play',
    ],
    schedule: '🔲 Add barre chords if nerve tolerates',
  },
  {
    phase: 'Month 3+',
    dates: 'Oct 27 onward',
    label: 'Normal Playing',
    color: '#7c3aed',
    changes: [
      '30–45 minute sessions, posture permitting',
      'Take a 30-second break every 15 min (stand, shoulder rolls, chin tuck)',
      'Full technique range — barre chords, fingerpicking, scales, songs',
      'By now you know which positions bother your spine and which don\'t',
      'Drums become an option once Modic converts to Type 2 (12-24 months)',
    ],
    schedule: '🔲 Full playing unlocked',
  },
];

export default function GuitarSection() {
  const [expandedWarmup, setExpandedWarmup] = useState(true);

  return (
    <>
      <Card title="Guitar Restart Guide" color={COLOR}>
        <P><strong>Why guitar is good for you specifically:</strong> Guitar is one of the best activities for your anxiety — focused attention on a non-threatening skill, bilateral hand coordination, and musical expression all activate parasympathetic pathways. It's basically moving meditation. Combined with your breath focus practice, this can meaningfully accelerate HR and cortisol improvements.</P>
        <P><strong>Why not drums (yet):</strong> Every drum hit transmits axial vibration through stick → wrist → arm → shoulder → spine. For Modic Type 1 with active inflammation, that's repeated micro-aggression to exactly the tissue you're trying to calm. Guitar has zero impact vibration. Once your Modic converts to Type 2 (12-24 months), drums become safe.</P>

        <div style={{
          background: `${COLOR}0a`, border: `1px solid ${COLOR}22`, borderRadius: 4,
          padding: '12px 14px', marginTop: 8,
        }}>
          <div style={{ fontSize: 12, fontFamily: MONO, color: COLOR, marginBottom: 6, letterSpacing: '0.06em' }}>
            KEY RULES
          </div>
          <div style={{ fontSize: 13, color: C.textSecondary, lineHeight: 1.6 }}>
            🔴 Pain above 3/10 in neck, low back, or arm = stop<br />
            🔴 Tingling or numbness in left hand/arm = stop immediately, do nerve flossing<br />
            🟡 Mild stiffness next morning = OK (stabilizers worked). Actual pain = overdid it<br />
            🟢 Acoustic or electric both fine — just sit upright, don't hunch toward amp/pedals
          </div>
        </div>
      </Card>

      <Card title="🪑 Posture Setup" color={COLOR}>
        <P><strong>This is non-negotiable.</strong> Bad posture during guitar playing can undo your physio work. Set up correctly EVERY time — it becomes automatic in 1-2 weeks.</P>
        <div style={{ marginTop: 8 }}>
          {[
            { step: 'Chair', detail: 'Use a chair with back support. Feet flat on floor (or one foot on a low footrest ~10cm). NO couch, NO bed, NO stool without backrest.' },
            { step: 'Guitar position', detail: 'Classical position: guitar rests on LEFT thigh (if right-handed), angled up 30-40°. This keeps your spine neutral and your neck from dropping to see the fretboard.' },
            { step: 'Spine', detail: 'Sit tall but relaxed. Natural lumbar curve maintained. Don\'t round forward to look at your fretting hand — bring the guitar to you.' },
            { step: 'Neck', detail: 'Chin slightly tucked (your physio chin tuck position). Glance down with your EYES, not your whole head. The fretboard comes up to you via the guitar angle.' },
            { step: 'Shoulders', detail: 'Relaxed, not hunched. Check every 5 minutes at first — most people unconsciously raise their right shoulder while strumming.' },
            { step: 'Left hand', detail: 'Thumb behind the neck (not wrapped over). Wrist as straight as possible. Use MINIMUM pressure to sound the note — most beginners press 3x harder than needed.' },
          ].map((item, i) => (
            <div key={i} style={{
              display: 'flex', gap: 10, padding: '8px 0',
              borderBottom: i < 5 ? `1px solid ${C.divider}` : 'none',
            }}>
              <span style={{
                fontSize: 12, fontFamily: MONO, color: COLOR,
                minWidth: 70, flexShrink: 0, paddingTop: 1, fontWeight: 600,
              }}>{item.step}</span>
              <span style={{ fontSize: 13, color: C.textPrimary, lineHeight: 1.5 }}>{item.detail}</span>
            </div>
          ))}
        </div>
      </Card>

      <Card
        title="🤸 Pre-Playing Warm-Up (~4 min)"
        color={COLOR}
        collapsible
        expanded={expandedWarmup}
        onToggle={() => setExpandedWarmup(p => !p)}
      >
        <P>Do this every time before picking up the guitar. It's quick and protects your cervical spine, wrists, and nerves.</P>
        {PRE_WARMUP.map((ex, i) => (
          <div key={i} style={{
            display: 'flex', gap: 10, padding: '8px 0',
            borderBottom: i < PRE_WARMUP.length - 1 ? `1px solid ${C.divider}` : 'none',
          }}>
            <span style={{ fontSize: 12, fontFamily: MONO, color: COLOR, minWidth: 20, flexShrink: 0 }}>{i + 1}.</span>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13, color: C.textPrimary, fontWeight: 500 }}>{ex.name}</div>
              <div style={{ fontSize: 12, color: C.textSecondary, marginTop: 2 }}>{ex.detail}</div>
            </div>
            <span style={{ fontSize: 11, fontFamily: MONO, color: C.textMuted, flexShrink: 0 }}>{ex.time}</span>
          </div>
        ))}
      </Card>

      <Card title="⏸ Mid-Session Break (every 15 min)" color={COLOR}>
        <P>Set a timer. When it goes off, put the guitar down and do this 30-second routine:</P>
        {MID_BREAK.map((ex, i) => (
          <div key={i} style={{
            display: 'flex', gap: 10, padding: '6px 0',
            borderBottom: i < MID_BREAK.length - 1 ? `1px solid ${C.divider}` : 'none',
          }}>
            <span style={{ fontSize: 12, fontFamily: MONO, color: COLOR, minWidth: 20, flexShrink: 0 }}>{i + 1}.</span>
            <div>
              <span style={{ fontSize: 13, color: C.textPrimary, fontWeight: 500 }}>{ex.name}</span>
              <span style={{ fontSize: 12, color: C.textSecondary }}> — {ex.detail}</span>
            </div>
          </div>
        ))}
      </Card>

      <Card title="🧊 Post-Playing Cool-Down (~2 min)" color={COLOR}>
        <P>Do this after every session to prevent tension buildup:</P>
        {POST_COOLDOWN.map((ex, i) => (
          <div key={i} style={{
            display: 'flex', gap: 10, padding: '6px 0',
            borderBottom: i < POST_COOLDOWN.length - 1 ? `1px solid ${C.divider}` : 'none',
          }}>
            <span style={{ fontSize: 12, fontFamily: MONO, color: COLOR, minWidth: 20, flexShrink: 0 }}>{i + 1}.</span>
            <div>
              <span style={{ fontSize: 13, color: C.textPrimary, fontWeight: 500 }}>{ex.name}</span>
              <span style={{ fontSize: 12, color: C.textSecondary }}> — {ex.detail}</span>
            </div>
          </div>
        ))}
      </Card>

      <Card title="⚠️ Warning Signs — When to Stop" color={COLOR}>
        <div style={{ marginTop: 4 }}>
          {[
            { sign: 'Tingling/numbness in left hand or arm', action: 'Stop immediately. Do radial + ulnar nerve glides. Try again tomorrow. If it persists across 3 sessions, that technique/position is too much for now.' },
            { sign: 'Pain above 3/10 in neck or low back', action: 'Stop. Check your posture — are you hunching? Is your head jutting forward? If pain persists with good posture, session was too long.' },
            { sign: 'Cold sensation in left hand', action: 'Stop, warm the hand, do nerve flossing. This is a vascular/nerve compression signal.' },
            { sign: 'Wrist pain in fretting hand', action: 'Check wrist angle — should be as straight as possible. Reduce grip pressure. If pain continues, you\'re pressing too hard or the action is too high (guitar setup issue).' },
            { sign: 'Shoulder/upper trap tightness', action: 'Normal in first 2 weeks. Do shoulder rolls mid-session. If it doesn\'t improve, check guitar position (may need a footrest to raise the guitar angle).' },
          ].map((item, i) => (
            <div key={i} style={{
              padding: '10px 0',
              borderBottom: i < 4 ? `1px solid ${C.divider}` : 'none',
            }}>
              <div style={{ fontSize: 13, color: '#dc2626', fontWeight: 500 }}>🔴 {item.sign}</div>
              <div style={{ fontSize: 12, color: C.textSecondary, marginTop: 4, lineHeight: 1.5 }}>→ {item.action}</div>
            </div>
          ))}
        </div>
      </Card>

      {/* ── Progression Calendar ─────────────────────────────────────────────── */}
      <Card title="📅 Progression Calendar" color={COLOR}>
        <P>Starting Monday, September 1. Each phase builds on the previous one.</P>

        {PHASES.map((phase, i) => (
          <div key={i} style={{
            padding: '14px 0',
            borderBottom: i < PHASES.length - 1 ? `1px solid ${C.divider}` : 'none',
          }}>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, marginBottom: 6 }}>
              <span style={{ fontSize: 13, fontFamily: MONO, color: phase.color, fontWeight: 600, minWidth: 80 }}>
                {phase.phase}
              </span>
              <span style={{ fontSize: 14, color: C.textPrimary, fontWeight: 500 }}>
                {phase.label}
              </span>
              <span style={{ fontSize: 11, fontFamily: MONO, color: C.textMuted }}>
                {phase.dates}
              </span>
            </div>
            <div style={{ marginLeft: 90 }}>
              {phase.changes.map((c, j) => (
                <div key={j} style={{ fontSize: 13, color: C.textSecondary, lineHeight: 1.5, padding: '2px 0' }}>
                  • {c}
                </div>
              ))}
              <div style={{
                fontSize: 11, fontFamily: MONO, color: phase.schedule.startsWith('✅') ? '#16a34a' : C.textMuted,
                marginTop: 6,
              }}>
                {phase.schedule}
              </div>
            </div>
          </div>
        ))}

        <div style={{
          marginTop: 16, padding: '10px 14px', background: C.inputBg,
          borderRadius: 4, border: `1px solid ${C.divider}`,
          fontSize: 12, fontFamily: MONO, color: C.textMuted, lineHeight: 1.5,
        }}>
          Note: Drums can be added once Modic Type 1 converts to Type 2 (est. 12-24 months from diagnosis).
          Monitor with follow-up MRI. Start with practice pad (low vibration) before a full kit.
        </div>
      </Card>
    </>
  );
}
