import { Card, CheckRow, Count, P, SmallBtn, Ul, Li } from '../components/shared';
import { useDayChecks } from '../hooks/useDayChecks';
import { useToday } from '../hooks/useToday';

const COLOR = '#7c3aed';

// Ticks are saved by date under these ids: only ever add
const SCHEDULE = [
  {
    time: '☀️ Breakfast',
    items: [
      { id: 'vitd',   name: 'Vitamin D3',            dose: '2,500 IU',   why: 'Keep for the winter. For bone, and below the 4,000 IU daily limit' },
      { id: 'k2',     name: 'Vitamin K2 MK-7 (Naka)', dose: '100 mcg',   why: 'Goes with the D3. Little direct proof, no known problem at this dose' },
      { id: 'omega3', name: 'Omega-3 (NutraSea HP)', dose: '2 softgels or fewer', why: 'The dose that does not wake up the reflux. General health: no study shows it changes Modic' },
    ],
  },
  {
    time: '🕐 Mid-morning, two hours after breakfast',
    items: [
      { id: 'ala',    name: 'Alpha Lipoic Acid',     dose: '600 mg',     why: 'Keep for now. A small trial in carpal tunnel found better nerve tests' },
      { id: 'b12',    name: 'B12 methylcobalamin',   dose: '1,000 mcg',  why: 'Nerves need it. Extra helps when you are low, so ask for it in your next blood test' },
    ],
  },
  {
    time: '🥤 In your shake, after training',
    items: [
      { id: 'whey',   name: 'Whey protein isolate',  dose: '1 scoop',    why: 'Food by another name. It makes 145 g of protein a day easier' },
      { id: 'creat',  name: 'Creatine',              dose: '5 g',        why: 'Keep. The best supported one you take, for strength and muscle. Any time of the day works' },
    ],
  },
  {
    time: '🌾 About 16:00',
    items: [
      { id: 'psyllium', name: 'Psyllium husk, plain', dose: 'see below', why: 'Fibre. Two hours or more away from every pill, because it can hold them back' },
    ],
  },
  {
    time: '🍽️ Dinner',
    items: [
      { id: 'curc',   name: 'Curcumin + piperine',   dose: '500 mg',     why: 'The first one to drop. Rare but serious liver injury is documented, some with black pepper. Stop with dark urine, yellow eyes or itching, and mention it at your next blood test' },
    ],
  },
  {
    time: '🌙 Before bed',
    items: [
      { id: 'mag',    name: 'Magnesium glycinate',   dose: '350 mg at most', why: 'Keep. 350 mg of actual magnesium is the limit for supplements, so check the label' },
      { id: 'preg',   name: 'Pregabalin',            dose: 'as prescribed', why: 'No alcohol with it. Never stop it suddenly, only change it with your doctor' },
    ],
  },
];

const ALL_IDS = SCHEDULE.flatMap((group) => group.items.map((item) => item.id));

export default function SupplementTracker() {
  const today = useToday();
  const [checks, toggle, clear] = useDayChecks('supplementChecks', today);

  return (
    <>
      <Card title="Daily Supplements" color={COLOR} action={
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Count done={ALL_IDS.filter((id) => checks[id]).length} total={ALL_IDS.length} />
          <SmallBtn onClick={clear}>clear all</SmallBtn>
        </div>
      }>
        <P style={{ margin: 0 }}>Tap each one as you take it. Resets daily. None of these has been shown to change Modic on a scan: they support muscle, bone and nerves.</P>
      </Card>

      {SCHEDULE.map((group) => (
        <Card key={group.time} title={group.time} color={COLOR}>
          {group.items.map((item) => (
            <CheckRow
              key={item.id} checked={checks[item.id]} onToggle={() => toggle(item.id)}
              name={item.name} right={item.dose} rightColor={COLOR} detail={item.why}
            />
          ))}
        </Card>
      ))}

      <Card title="How to take psyllium" color={COLOR}>
        <Ul>
          <Li><strong>Dose:</strong> 3–4 g once a day in week 1, 7 g in weeks 2–3, then up to 10 g if your stomach is happy. Weigh it once: whole husk is much fluffier than powder.</Li>
          <Li><strong>Water:</strong> stir into 300 ml, drink it straight away, then another glass. Never dry, never in yogurt or oats, no capsules.</Li>
          <Li><strong>Timing:</strong> 16:00 is two hours or more from every pill you take, and hours before you lie down.</Li>
          <Li><strong>Stop and ask your doctor</strong> if food, pills or the psyllium itself ever feel stuck in your throat or chest.</Li>
        </Ul>
      </Card>
    </>
  );
}
