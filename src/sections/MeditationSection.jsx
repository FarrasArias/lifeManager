import { useState } from 'react';
import { Card, P, Ul, Li, SectionTitle } from '../components/shared';
import { MONO } from '../constants/sections';
import { C } from '../constants/colors';

const COLOR = '#7c3aed';

const TECHNIQUES = [
  {
    id: 'breath',
    title: '🌬️ Breath Focus (Focused-Attention Meditation)',
    evidence: 'Strong — multiple RCTs show reduced anxiety, lower cortisol, improved sleep onset. 8 weeks of 10-20 min/day lowers inflammatory markers (IL-6, CRP).',
    when: 'Pre-bed (9:00–9:15pm) or morning post-breakfast',
    duration: '5–10 min',
    steps: [
      'Sit comfortably or lie down. Spine neutral — don\'t strain your neck. Close your eyes.',
      'Breathe normally through your nose. Don\'t try to control the breath — just observe it.',
      'Count each exhale: 1… 2… 3… up to 10, then start over at 1.',
      'When your mind wanders (it will, constantly — this is normal and expected), notice it without judgment. Just think "wandered" and return to counting at 1.',
      'The goal is NOT to empty your mind. The goal is to notice when attention drifts and gently redirect it. Each time you catch a drift, that IS the exercise — like a rep in the gym.',
      'When the timer goes off, sit for 10-15 seconds before opening your eyes.',
    ],
    tips: [
      'Don\'t judge "good" or "bad" sessions. A session where you caught 50 drifts was 50 reps — better training than a session where you zoned out and didn\'t notice.',
      'Physical sensations (itches, restlessness, spine discomfort) are normal. Observe them. They usually pass in 15-30 seconds if you don\'t react.',
      'If counting feels forced, just observe the sensation of air entering and leaving your nostrils.',
    ],
  },
  {
    id: 'bodyscan',
    title: '🧘 Body Scan',
    evidence: 'Strong for chronic pain populations — reduces pain catastrophizing and improves pain tolerance. Part of clinical MBSR protocol. Particularly effective for spine pain awareness.',
    when: 'Pre-bed, after breath focus (once you\'re comfortable with breath focus alone)',
    duration: '5–15 min',
    steps: [
      'Lie down (ideal for your spine). Arms by your sides, palms up. Close your eyes.',
      'Start at the top of your head. Notice any sensation: warmth, tension, tingling, nothing at all. All are fine.',
      'Slowly move attention down: forehead → eyes → jaw (notice if you\'re clenching) → neck → shoulders.',
      'Continue: upper back → arms → hands → chest → stomach → lower back (your lumbar area — don\'t tense, just observe).',
      'Continue: hips → thighs → knees → calves → feet → toes.',
      'If you find a tense area, don\'t try to fix it. Just breathe into it — imagine the breath flowing to that spot. Often the tension releases on its own.',
      'After reaching your toes, take 3 slow breaths and open your eyes.',
    ],
    tips: [
      'Your lumbar spine area will likely draw your attention. That\'s fine — observe without adding the story ("it hurts because of the Modic changes, what if it gets worse…"). Just: sensation, observed, moving on.',
      'Many people fall asleep during a body scan. If this happens pre-bed, that\'s a feature, not a bug.',
      'This technique retrains your brain\'s relationship with pain signals — it learns to observe without amplifying.',
    ],
  },
  {
    id: 'nsdr',
    title: '😴 NSDR / Yoga Nidra (Non-Sleep Deep Rest)',
    evidence: 'Moderate-strong — increases dopamine ~65% in basal ganglia (Stanford). Improves deep sleep quality when done in the afternoon. Compensates for sleep debt without the grogginess of napping.',
    when: 'Afternoon break (4:15pm slot) or weekend',
    duration: '10–20 min',
    steps: [
      'Lie down (or recline in a chair). Close your eyes.',
      'Take 3 deep breaths: inhale through nose (4s), exhale slowly through mouth (8s).',
      'Bring attention to your body feeling heavy against the surface. Don\'t resist gravity — let everything sink.',
      'Cycle through body parts (like a body scan) but with an intention of "releasing" each area. Mentally say "my right hand is heavy and warm" and move on.',
      'You may enter a state between waking and sleeping. This is the target zone — conscious but deeply relaxed.',
      'After 10-20 min (use a gentle alarm), wiggle your fingers and toes, take a deep breath, and sit up slowly.',
    ],
    tips: [
      'This is the best technique for "I only slept 5 hours last night" recovery days. It\'s not a replacement for sleep, but it meaningfully reduces the cognitive and physical cost of a bad night.',
      'YouTube: search "Andrew Huberman NSDR" or "Yoga Nidra 10 minutes" for free guided sessions to learn the technique.',
      'Once you learn the pattern, you can do it unguided anywhere — even lying on a bench during a break.',
    ],
  },
  {
    id: 'breathing478',
    title: '💨 4-7-8 Breathing (Acute Relaxation)',
    evidence: 'Moderate — directly activates the vagus nerve, shifting from sympathetic (fight-or-flight) to parasympathetic (rest-and-digest). Fastest technique for lowering HR acutely.',
    when: 'In bed, lights off, right before sleep. Also useful during anxiety spikes.',
    duration: '3–5 min (6-8 cycles)',
    steps: [
      'Lie in bed with lights off. Tongue tip touches the ridge behind your upper front teeth (stays there the whole time).',
      'Exhale completely through your mouth with a whoosh sound.',
      'Close your mouth. Inhale quietly through your nose for 4 counts.',
      'Hold your breath for 7 counts.',
      'Exhale completely through your mouth (whoosh) for 8 counts.',
      'That\'s one cycle. Repeat 4-8 times.',
      'The exhale being longer than the inhale is what triggers the parasympathetic response. Don\'t rush the counts.',
    ],
    tips: [
      'If 4-7-8 feels too long at first, use 3-5-6 and work up.',
      'This is a tool, not a practice. Use it on demand — when you can\'t fall asleep, during an anxiety spike, before a stressful meeting.',
      'Your watch data shows your HR is highest 8pm-1am. Doing this in bed will directly bring that number down.',
    ],
  },
];

export default function MeditationSection() {
  const [expanded, setExpanded] = useState({ breath: true });
  const toggle = (id) => setExpanded(p => ({ ...p, [id]: !p[id] }));

  return (
    <>
      <Card title="Meditation & Breathwork" color={COLOR}>
        <P><strong>Why this matters for you specifically:</strong> Your watch data shows a resting HR of 76 bpm (should be ~60), highest HR between 8pm–1am, and bedtime averaging midnight instead of 9:30pm. Chronic stress/anxiety keeps your sympathetic nervous system firing at night, which slows Modic Type 1 healing, keeps paraspinal muscles tense, and reduces deep sleep quality.</P>
        <P>Meditation is one of the most evidence-backed non-pharmacological interventions for all three. The techniques below are ordered from simplest to most advanced. Start with breath focus only.</P>

        <div style={{
          background: '#7c3aed0a', border: `1px solid #7c3aed22`, borderRadius: 4,
          padding: '12px 14px', marginTop: 8,
        }}>
          <div style={{ fontSize: 12, fontFamily: MONO, color: COLOR, marginBottom: 6, letterSpacing: '0.06em' }}>
            YOUR TARGETS
          </div>
          <div style={{ fontSize: 13, color: C.textSecondary, lineHeight: 1.6 }}>
            ⦿ Resting HR: 76 → 60-65 bpm (12-16 week timeline)<br />
            ⦿ Bedtime: midnight → 9:30pm (start by moving 30 min earlier each week)<br />
            ⦿ Nighttime HR pattern: reduce 8pm-1am peak through parasympathetic activation<br />
            ⦿ Cortisol: lower chronic levels to support Modic 1 → Type 2 conversion
          </div>
        </div>
      </Card>

      {TECHNIQUES.map(tech => (
        <Card
          key={tech.id}
          title={tech.title}
          color={COLOR}
          collapsible
          expanded={!!expanded[tech.id]}
          onToggle={() => toggle(tech.id)}
        >
          <SectionTitle color="#16a34a">Evidence</SectionTitle>
          <P>{tech.evidence}</P>

          <SectionTitle color={COLOR}>When & Duration</SectionTitle>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 12 }}>
            <div style={{
              padding: '6px 12px', background: C.inputBg, borderRadius: 4,
              border: `1px solid ${C.divider}`, fontSize: 12, fontFamily: MONO, color: C.textSecondary,
            }}>
              🕐 {tech.when}
            </div>
            <div style={{
              padding: '6px 12px', background: C.inputBg, borderRadius: 4,
              border: `1px solid ${C.divider}`, fontSize: 12, fontFamily: MONO, color: C.textSecondary,
            }}>
              ⏱ {tech.duration}
            </div>
          </div>

          <SectionTitle color={COLOR}>How to do it</SectionTitle>
          <div style={{ marginBottom: 12 }}>
            {tech.steps.map((step, i) => (
              <div key={i} style={{
                display: 'flex', gap: 10, padding: '8px 0',
                borderBottom: i < tech.steps.length - 1 ? `1px solid ${C.divider}` : 'none',
              }}>
                <span style={{
                  fontSize: 12, fontFamily: MONO, color: COLOR,
                  minWidth: 20, flexShrink: 0, paddingTop: 1,
                }}>{i + 1}.</span>
                <span style={{ fontSize: 13, color: C.textPrimary, lineHeight: 1.5 }}>{step}</span>
              </div>
            ))}
          </div>

          <SectionTitle color="#d97706">Tips</SectionTitle>
          <Ul>
            {tech.tips.map((tip, i) => (
              <Li key={i}>{tip}</Li>
            ))}
          </Ul>
        </Card>
      ))}

      {/* ── Progression Calendar ─────────────────────────────────────────────── */}
      <Card title="📅 Progression Calendar" color={COLOR}>
        <P>Follow this timeline. After each phase, update the Daily Schedule section in the app to reflect the new additions.</P>

        {[
          {
            phase: 'Week 1–2',
            label: 'Foundation',
            color: '#16a34a',
            changes: [
              '5 min breath focus, pre-bed (9:00–9:05pm)',
              'Count breaths 1-10, repeat. Timer on phone, no app needed.',
              'Goal: build the habit. Don\'t worry about "doing it right."',
            ],
            schedule: '✅ Added to Daily Schedule',
          },
          {
            phase: 'Week 3–4',
            label: 'Extend + Body Scan',
            color: '#2563eb',
            changes: [
              'Extend to 10 min: 5 min breath focus → 5 min body scan',
              'Still pre-bed only (9:00–9:10pm)',
              'You should notice: falling asleep faster, less nighttime restlessness',
            ],
            schedule: '🔲 Update Daily Schedule: change meditation to 10 min',
          },
          {
            phase: 'Month 2',
            label: 'Add Morning Session',
            color: '#d97706',
            changes: [
              'Keep 10 min pre-bed (breath + body scan)',
              'Add 5 min morning breath focus after breakfast (~7:35am)',
              'Total: 15 min/day split across 2 sessions',
              'Morning session sets parasympathetic tone for the day — cortisol regulation',
            ],
            schedule: '🔲 Update Daily Schedule: add 5 min morning meditation',
          },
          {
            phase: 'Month 3+',
            label: 'Optional: Add NSDR',
            color: '#7c3aed',
            changes: [
              'Keep morning + pre-bed sessions',
              'Add 10-20 min NSDR during afternoon break (~4:15pm) on days you slept poorly',
              'Use 4-7-8 breathing on demand during anxiety spikes',
              'Total: 15-35 min/day depending on need',
            ],
            schedule: '🔲 Update Daily Schedule: add optional NSDR in afternoon slot',
          },
        ].map((phase, i) => (
          <div key={i} style={{
            padding: '14px 0',
            borderBottom: i < 3 ? `1px solid ${C.divider}` : 'none',
          }}>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, marginBottom: 6 }}>
              <span style={{ fontSize: 13, fontFamily: MONO, color: phase.color, fontWeight: 600, minWidth: 80 }}>
                {phase.phase}
              </span>
              <span style={{ fontSize: 14, color: C.textPrimary, fontWeight: 500 }}>
                {phase.label}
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
          Note: Check your watch data (resting HR, readiness score) after each phase to see objective improvement.
          Expect: resting HR -3 to -5 bpm by week 4, -8 to -12 bpm by month 3.
        </div>
      </Card>
    </>
  );
}
