import { useState } from 'react';
import { Card, P, Ul, Li, SectionTitle } from '../components/shared';
import { MONO } from '../constants/sections';
import { C } from '../constants/colors';

const COLOR = '#0d9488';

export default function Ailments() {
  const [expanded, setExpanded] = useState({ lumbar: true });
  const toggle = (id) => setExpanded(p => ({ ...p, [id]: !p[id] }));

  return (
    <>
      <Card title="Your Medical Profile" color={COLOR}>
        <P>All training, nutrition, and supplement decisions in this app are built around these specific findings. This is your reference — show it to new physios, trainers, or doctors so they understand the full picture.</P>
      </Card>

      <Card title="Lumbar Spine (MRI June 2026)" color={COLOR}
        collapsible expanded={!!expanded.lumbar} onToggle={() => toggle('lumbar')}>
        <SectionTitle color={COLOR}>Structural findings</SectionTitle>
        <Ul>
          <Li><strong>Rectification of lumbar lordosis</strong> + lateral curve (right, apex L3) — your lower back has lost its natural curve and bends to the right.</Li>
          <Li><strong>Disc bulges at L3-L4, L4-L5, L5-S1</strong> — Pfirrmann modified grade 3. Three-level involvement, moderate degeneration.</Li>
          <Li><strong>~15% spinal canal narrowing</strong> + ~20% neuroforaminal narrowing — the nerve exit tunnels are partially squeezed.</Li>
          <Li><strong>Facet joint hypertrophy</strong> — the small joints in your spine are enlarged/inflamed.</Li>
          <Li><strong>Interfacet synovial effusion</strong> — fluid in the facet joints, a sign of active irritation.</Li>
          <Li><strong>Bone spurs (espículas óseas)</strong> — bony growths from chronic stress.</Li>
          <Li><strong>Moderate ligamentum flavum thickening</strong> — contributes to canal narrowing.</Li>
          <Li><strong>6mm hemangioma at L5</strong> — incidental, not clinically relevant.</Li>
        </Ul>

        <SectionTitle color="#dc2626">Critical findings</SectionTitle>
        <Ul>
          <Li><strong style={{ color: '#dc2626' }}>Modic Type 1 endplate changes</strong> — active inflammatory stage in the vertebral endplates. This is why anti-inflammatory nutrition and supplements (omega-3, curcumin) are critical. Modic 1 can progress to Modic 2 (fatty) or resolve with proper management.</Li>
          <Li><strong style={{ color: '#dc2626' }}>Thinned paraspinal muscles + both psoas muscles with fatty infiltration</strong> — the muscles that protect your spine have atrophied and been replaced with fat. Rebuilding these is the #1 goal of your gym program. Every exercise is chosen to strengthen these without overloading your discs.</Li>
          <Li><strong style={{ color: '#dc2626' }}>Possible bilateral nerve root contact</strong> — nerves may be touching disc material. This is why you feel symptoms in your legs/feet and why nerve flossing is mandatory before training.</Li>
        </Ul>

        <SectionTitle color={COLOR}>What this means for training</SectionTitle>
        <Ul>
          <Li>No heavy axial loading (heavy squats, deadlifts, overhead press standing).</Li>
          <Li>Moderate loads, 8-15 rep range, RIR 2-3 — never grind reps.</Li>
          <Li>Core stability is the top priority — dead bugs, bird-dogs, Pallof presses.</Li>
          <Li>Always hip hinge, never round your back. Keep loads close to body.</Li>
          <Li>Warm up + nerve floss before every session, no exceptions.</Li>
        </Ul>
      </Card>

      <Card title="Cervical Spine (X-ray)" color={COLOR}
        collapsible expanded={!!expanded.cervical} onToggle={() => toggle('cervical')}>
        <Ul>
          <Li><strong>Cervical lordosis rectification</strong> — lost natural neck curve (why chin tucks are mandatory).</Li>
          <Li><strong>C2-C3 anterolisthesis Grade I Meyerding</strong> — C2 has slipped slightly forward on C3.</Li>
          <Li><strong>C3-C4 retrolisthesis Grade I Meyerding</strong> — C3 has slipped slightly backward on C4.</Li>
          <Li><strong>Scoliotic attitude to the left (Cobb 7°)</strong> — mild sideways curve.</Li>
          <Li><strong>Facet joint sclerosis</strong> — hardening of the cervical facet joints.</Li>
          <Li><strong>Uncovertebral arthrosis</strong> — wear in the small joints unique to cervical vertebrae. Can compress nerves as they exit.</Li>
        </Ul>

        <SectionTitle color={COLOR}>What this means for training</SectionTitle>
        <Ul>
          <Li>Chin tucks daily — the single most important exercise for cervical lordosis restoration.</Li>
          <Li>No behind-the-neck presses or pulldowns. Ever.</Li>
          <Li>Face pulls and scap retraction work on push days to support cervical posture.</Li>
          <Li>Screen at eye level. Postural breaks every 30 min during desk/teaching work.</Li>
        </Ul>
      </Card>

      <Card title="Left Arm / Nerve Involvement" color={COLOR}
        collapsible expanded={!!expanded.arm} onToggle={() => toggle('arm')}>
        <P>Pain in shoulder/arm area with coldness on outside of left elbow. Likely radial nerve involvement with possible ulnar/cubital component.</P>
        <Ul>
          <Li><strong>Source is likely cervical:</strong> Given C2-C4 slippage, facet sclerosis, and uncovertebral arthrosis, this arm pain is probably cervical radiculopathy — nerve compression at the neck level radiating down.</Li>
          <Li><strong>Radial nerve glides</strong> — mandatory before every gym session.</Li>
          <Li><strong>Ulnar nerve glides</strong> — mandatory before every gym session.</Li>
          <Li><strong>Avoid full lockout</strong> on presses and pulldowns — stop 5-10° before full extension.</Li>
          <Li><strong>Neutral grip</strong> preferred when possible to reduce nerve tension.</Li>
        </Ul>
        <P style={{ fontSize: 12, color: C.textMuted }}>If symptoms worsen, discuss a cervical MRI or nerve conduction study with your physio to confirm the source.</P>
      </Card>

      <Card title="Anxiety & Pregabalin" color={COLOR}
        collapsible expanded={!!expanded.anxiety} onToggle={() => toggle('anxiety')}>
        <P>Anxiety is significantly improved with pregabalin. It connects to everything: worsens muscle tension (bad for spine), disrupts sleep (bad for recovery), and increases pain perception.</P>
        <Ul>
          <Li><strong>Exercise is anxiolytic:</strong> Consistent training is one of the most evidence-backed anxiety reducers. Your gym routine directly helps your mental health.</Li>
          <Li><strong>Sleep is anxiolytic:</strong> 8.5h in bed target directly reduces baseline anxiety.</Li>
          <Li><strong>Pregabalin + magnesium before bed:</strong> Both support relaxation and nerve pain management. Magnesium helps pregabalin work better.</Li>
        </Ul>
      </Card>

      <Card title="Supplement-to-Condition Map" color={COLOR}>
        <P>Every supplement in your stack targets a specific MRI finding:</P>
        <div style={{ fontSize: 13, color: C.textSecondary, lineHeight: 1.8 }}>
          {[
            { sup: 'Omega-3 (EPA/DHA)', target: 'Modic 1 endplate inflammation + nerve myelin repair' },
            { sup: 'Vitamin D3', target: 'Vertebral bone health, disc repair' },
            { sup: 'Vitamin K2', target: 'Directs calcium to vertebrae/facet joints' },
            { sup: 'Creatine', target: 'Paraspinal + psoas muscle rebuilding' },
            { sup: 'Alpha Lipoic Acid', target: 'Nerve repair (radiculopathy)' },
            { sup: 'B12 methylcobalamin', target: 'Nerve myelin repair (left arm + lumbar)' },
            { sup: 'Curcumin + piperine', target: 'Facet joint inflammation (NF-κB pathway)' },
            { sup: 'Magnesium glycinate', target: 'Paraspinal muscle relaxation + sleep' },
            { sup: 'Whey protein', target: 'Paraspinal + psoas rebuilding (1.6-2.2g/kg)' },
          ].map((s, i) => (
            <div key={i} style={{
              display: 'flex', gap: 8, padding: '5px 0',
              borderBottom: i < 8 ? `1px solid ${C.divider}` : 'none',
            }}>
              <span style={{ fontFamily: MONO, fontSize: 12, color: '#7c3aed', minWidth: 160, flexShrink: 0 }}>{s.sup}</span>
              <span>→ {s.target}</span>
            </div>
          ))}
        </div>
      </Card>
    </>
  );
}
