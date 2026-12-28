import { useState } from 'react';
import { Card, P, Ul, Li } from '../components/shared';
import { MONO } from '../constants/sections';
import { C } from '../constants/colors';

const COLOR = '#b45309';

const PRE_WARMUP = [
  { name: 'Chin tucks', detail: '5 reps, hold 5s each — counteracts forward-head tendency of guitar playing', time: '30s' },
  { name: 'Shoulder rolls', detail: '10 forward, 10 backward — loosen upper traps before holding the instrument', time: '30s' },
  { name: 'Wrist circles', detail: '10 each direction, each hand — mobilize wrist joint gently', time: '30s' },
  { name: 'Finger extensions', detail: 'Spread all fingers wide, hold 3s, release. 10 reps — counteracts flexor dominance from gripping', time: '20s' },
  { name: 'Tendon glides', detail: '5 each hand: straight, hook, full fist, tabletop, flat fist. No reverse prayer stretch: it holds the wrists fully bent and squeezes the median nerve', time: '30s' },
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
  { name: 'Forearm massage', detail: 'Thumb of the other hand on the meaty part of the forearm, 30s each side. Stay away from the wrist' },
];

export default function GuitarSection() {
  const [expandedWarmup, setExpandedWarmup] = useState(true);

  return (
    <>
      <Card title="Guitar Guide" color={COLOR}>
        <P><strong>Why guitar is good for you:</strong> full attention on something you enjoy is a good way to switch off, close to what your breathing practice does. The limit is the left elbow and the hand nerves, so short and relaxed wins.</P>
        <P><strong>Why not drums (yet):</strong> thousands of small grips and wrist movements are the last thing your elbow tendon needs now. No study links drumming to Modic changes, so for your back this is caution and not a rule. Ask again when the elbow is calm and the repeat MRI is done (July to October 2027).</P>

        <div style={{
          background: `${COLOR}0a`, border: `1px solid ${COLOR}22`, borderRadius: 4,
          padding: '12px 14px', marginTop: 8,
        }}>
          <div style={{ fontSize: 12, fontFamily: MONO, color: COLOR, marginBottom: 6, letterSpacing: '0.06em' }}>
            KEY RULES
          </div>
          <div style={{ fontSize: 13, color: C.textSecondary, lineHeight: 1.6 }}>
            🟢 Strap on the left forearm, wrists as straight as you can<br />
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

      <Card title="⏸ Break at about 10 minutes" color={COLOR}>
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
            { sign: 'Cold sensation in left hand', action: 'Stop and loosen the strap first. Warm the hand, then do the nerve glides.' },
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

      <Card title="📅 Now and next" color={COLOR}>
        <Ul>
          <Li><strong>Now:</strong> 15–20 minutes a day, whenever it fits, with a short break at about 10 minutes.</Li>
          <Li><strong>Barre chords:</strong> only when the elbow is at 2/10 or less and nothing tingles. Partial barres otherwise.</Li>
          <Li><strong>More time:</strong> from February, add 5 minutes a week as long as the elbow is no worse the next day. Stop adding at 30.</Li>
          <Li><strong>On elbow block days</strong> guitar is extra work for the same tendon, so keep it easy.</Li>
        </Ul>
      </Card>
    </>
  );
}
