import { useState } from 'react';
import { Card, Facts, P, Ul, Li, SectionTitle } from '../components/shared';
import { C } from '../constants/colors';

const COLOR = '#0d9488';

export default function Ailments() {
  const [expanded, setExpanded] = useState({ modic: true });
  const section = (id) => ({
    color: COLOR, collapsible: true, expanded: !!expanded[id],
    onToggle: () => setExpanded((prev) => ({ ...prev, [id]: !prev[id] })),
  });

  return (
    <>
      <Card title="Your Medical Profile" color={COLOR}>
        <P style={{ margin: 0 }}>Training, food and supplements in this app are built around these findings. Show this page to new physios, trainers or doctors so they get the full picture.</P>
      </Card>

      <Card title="Modic 1: can it go away, and how to stop it" {...section('modic')}>
        <P><strong>In short:</strong> it can go away, but rarely, and nobody has found a diet, exercise plan or supplement that makes it happen. The clearest pattern in the studies is a segment that became calm and stable. That is what we copy, and it is also your best chance of stopping it. Your report calls the change “minimal”, which is a good place to start.</P>

        <SectionTitle color={COLOR}>What happened when people were scanned again</SectionTitle>
        <Ul>
          <Li><strong>Second MRI of 36 type 1 endplates:</strong> 18 the same, 13 turned into type 2 (the quieter, fatty type), 3 into type 3, 2 back to normal.</Li>
          <Li><strong>One year later in an antibiotic trial:</strong> the swelling had shrunk in more than half of the patients, on the drug and on placebo alike.</Li>
          <Li><strong>Size matters:</strong> small changes at the edge of the bone come and go. Those that reach deeper usually stay.</Li>
          <Li><strong>Long term:</strong> after 13 years, people with Modic changes were not worse off than people without them.</Li>
        </Ul>

        <SectionTitle color={COLOR}>What did the people who reversed it do?</SectionTitle>
        <Ul>
          <Li><strong>No shared habit is known.</strong> No study we found says what the few who went back to normal had done.</Li>
          <Li><strong>The clearest pattern is stability.</strong> Of 38 people whose segment was fixed with surgery, 6 went back to normal, 22 moved to type 2 and 10 stayed the same. You do not need surgery for a minimal change, but it shows what to aim for.</Li>
          <Li><strong>Bone drugs and disc injections</strong> had small or short effects in small studies. Not for a back that is getting better.</Li>
        </Ul>

        <SectionTitle color={COLOR}>Your best odds of stopping it</SectionTitle>
        <P>Nobody can promise this. These are the things with some evidence behind them, and all of them are in your plan.</P>
        <Facts width={110} rows={[
          ['1. Keep it still', 'No load while your back is bent, twisted or arched. Type 1 goes together with more movement in the segment, and the area grew under load in 26 of 38 people'],
          ['2. Rebuild', 'Reverse back extensions and bird-dogs with a hold, Sunday, Tuesday and Wednesday. Of three back programmes, only the one with a hold made the deep back muscle grow in 10 weeks'],
          ['3. Walk', 'Thursday and Saturday, and whenever you can. In back pain in general, walking nearly doubled the time until the next episode'],
          ['4. Break it up', 'Change position every hour. Long standing counts too, not only sitting'],
          ['5. Mornings', 'No deep bending in the first hour or two after waking, when the discs hold the most fluid'],
          ['6. Waist', 'Higher body weight goes together with larger changes, and smoking plus overweight with more of them. If your waist grows more than 4 cm, start the cut early'],
          ['7. Flare-ups', 'Act on day one: a third fewer sets, more short walks, lie down for 10 minutes when it builds up. No bed rest: resting two hours a day did no better than exercise'],
          ['8. Sleep', 'Eight hours in bed. Bad sleep and pain feed each other'],
        ]} />

        <SectionTitle color={COLOR}>How we will know</SectionTitle>
        <Ul>
          <Li>Score your <strong>low back</strong> every day in the Daily Tracker. When type 1 shrinks, people tend to have less disability.</Li>
          <Li>Ask for a <strong>repeat MRI between July and October 2027,</strong> same settings as the first and with STIR images, which show the swelling best. Sooner with new weakness.</Li>
          <Li><strong>If the back pain itself gets worse for three months</strong> in spite of all this, ask your doctor about a trial with a rigid brace or nerve ablation (basivertebral). Both are for lasting back pain, not for a scan.</Li>
          <Li><strong>Not worth chasing:</strong> antibiotic pills, infliximab, or supplements for Modic.</Li>
        </Ul>
        <P style={{ fontSize: 12, color: C.textMuted, margin: 0 }}>The studies are listed in your plan PDF, version 2.</P>
      </Card>

      <Card title="Left elbow tendon (doctor, December 2026)" {...section('elbow')}>
        <P>There is damage in the tendon on the outside of the left elbow, and it has been taking more load than it can handle.</P>
        <Ul>
          <Li><strong>Strength three times a week</strong> on alternate days: holds first, then slow lowering for 10–15 seconds. It is in the Gym Tracker on Saturday, Monday and Wednesday.</Li>
          <Li><strong>Pain at 2–3/10 or less,</strong> during and for 24 hours after.</Li>
          <Li><strong>Strap</strong> for pulling, curling, cooking, carrying and guitar. Off at rest and in bed.</Li>
          <Li><strong>Avoid for now:</strong> palm-down pulling, reverse curls, hanging.</Li>
          <Li><strong>Expect about 12 weeks,</strong> not two. If it is not clearly better by the end of March, ask for a new scan and for the size of the tear.</Li>
          <Li><strong>Careful with cortisone injections:</strong> they feel better at first, but after a year people did worse than with a placebo injection.</Li>
        </Ul>
      </Card>

      <Card title="Hand nerves: median, both sides, more on the right" {...section('hands')}>
        <P>Tingling after a long time at the computer. No regular numbness.</P>
        <Ul>
          <Li><strong>Straight wrists</strong> at the keyboard, on every lift and in bed.</Li>
          <Li><strong>Nothing tight or pressing on the palm side of the wrist:</strong> no lifting straps, no massage there. Planks, push-ups and bird-dogs on fists or forearms.</Li>
          <Li><strong>Tendon glides and the median slider</strong> every morning and evening.</Li>
          <Li><strong>Tell your physio</strong> if your thumb, index or middle finger go numb at night, or if you start dropping things.</Li>
        </Ul>
      </Card>

      <Card title="Left arm nerves" {...section('arm')}>
        <P>Discomfort in the shoulder and arm, and coldness on the outside of the left elbow. The tendon now explains much of the elbow pain. The coldness may still come from the radial nerve or the neck: in one study, 4 in 10 people with tennis elbow also had an irritable radial nerve.</P>
        <Ul>
          <Li><strong>Radial and ulnar nerve glides</strong> before every gym session and in the evening set.</Li>
          <Li><strong>Avoid full lockout</strong> on presses and pulldowns. Stop 5–10° before.</Li>
          <Li><strong>Neutral grip</strong> when possible to reduce nerve tension.</Li>
        </Ul>
        <P style={{ fontSize: 12, color: C.textMuted, margin: 0 }}>If it gets worse, ask about a cervical MRI or a nerve conduction study to confirm the source.</P>
      </Card>

      <Card title="Lumbar Spine (MRI June 2026)" {...section('lumbar')}>
        <SectionTitle color={COLOR}>Structural findings</SectionTitle>
        <Ul>
          <Li><strong>Rectification of lumbar lordosis</strong> + lateral curve (right, apex L3) — your lower back has lost its natural curve and bends to the right.</Li>
          <Li><strong>Disc bulges at L3-L4, L4-L5, L5-S1</strong> — modified Pfirrmann grade 3 of 8, towards the mild end.</Li>
          <Li><strong>~15% spinal canal narrowing</strong> + ~20% neuroforaminal narrowing — the nerve exit tunnels are partially squeezed.</Li>
          <Li><strong>Facet joint hypertrophy</strong> — the small joints in your spine are enlarged/inflamed.</Li>
          <Li><strong>Interfacet synovial effusion</strong> — fluid in the facet joints, a sign of active irritation.</Li>
          <Li><strong>Bone spurs (espículas óseas)</strong> — bony growths from chronic stress.</Li>
          <Li><strong>Moderate ligamentum flavum thickening</strong> — contributes to canal narrowing.</Li>
          <Li><strong>6mm hemangioma at L5</strong> — incidental, not clinically relevant.</Li>
        </Ul>

        <SectionTitle color="#dc2626">What the training works on</SectionTitle>
        <Ul>
          <Li><strong>Modic Type 1 endplate changes</strong> — swelling in the bone next to a worn disc. See the card above.</Li>
          <Li><strong>Thinned paraspinal muscles + both psoas muscles with fatty infiltration</strong> — the muscles that protect your spine have shrunk. The muscle can grow back. The fat already inside it probably stays.</Li>
          <Li><strong>Possible bilateral nerve root contact</strong> — nerves may be touching disc material. This may be why you feel symptoms in your legs and feet, and why the glides come before training.</Li>
        </Ul>

        <SectionTitle color={COLOR}>What this means for training</SectionTitle>
        <Ul>
          <Li>No weight on your shoulders or overhead, as your doctor said. No heavy squats or deadlifts.</Li>
          <Li>8–20 reps. Keep 2–3 reps in reserve on leg press, hip thrust and back work.</Li>
          <Li>Hinge at the hips, never round or arch under load. Keep loads close to your body.</Li>
          <Li>Warm up and do the glides before every session, no exceptions.</Li>
        </Ul>
      </Card>

      <Card title="Cervical Spine (X-ray)" {...section('cervical')}>
        <Ul>
          <Li><strong>Cervical lordosis rectification</strong> — lost natural neck curve.</Li>
          <Li><strong>C2-C3 anterolisthesis Grade I Meyerding</strong> — C2 has slipped slightly forward on C3.</Li>
          <Li><strong>C3-C4 retrolisthesis Grade I Meyerding</strong> — C3 has slipped slightly backward on C4.</Li>
          <Li><strong>Scoliotic attitude to the left (Cobb 7°)</strong> — mild sideways curve.</Li>
          <Li><strong>Facet joint sclerosis</strong> — hardening of the cervical facet joints.</Li>
          <Li><strong>Uncovertebral arthrosis</strong> — wear in the small joints unique to cervical vertebrae. Can compress nerves as they exit.</Li>
        </Ul>

        <SectionTitle color={COLOR}>What this means for training</SectionTitle>
        <Ul>
          <Li>Chin tucks and chin nods: they train the deep neck muscles. In school teachers with neck pain, adding this to normal exercise improved pain and function further.</Li>
          <Li>Low-effort holds only. No heavy shrugs, no neck bridges, nothing behind the neck. Ever.</Li>
          <Li>Rows, reverse flys and Y raises support the neck from below.</Li>
          <Li>Screen at eye level, phone up to your face, one pillow that keeps the neck straight, a break every hour.</Li>
        </Ul>
      </Card>

      <Card title="Anxiety & Pregabalin" {...section('anxiety')}>
        <P>Anxiety is significantly improved with pregabalin. It connects to everything: muscle tension, sleep and how strongly you feel pain.</P>
        <Ul>
          <Li><strong>Exercise and sleep both help.</strong> Regular training and a regular bedtime are part of this treatment too.</Li>
          <Li><strong>Pregabalin exactly as prescribed.</strong> No alcohol, and never stop it suddenly.</Li>
          <Li><strong>It can add weight:</strong> in trials 8% of people gained 7% or more, against 3% on placebo. The scale average will show it early.</Li>
        </Ul>
      </Card>
    </>
  );
}
