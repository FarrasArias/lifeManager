import { Card, CheckRow, Count, P } from './shared';
import { useDayChecks } from '../hooks/useDayChecks';
import { useToday } from '../hooks/useToday';
import { flavourFor, PREP_RULES, SUNDAY_PREP } from '../constants/food';

export default function SundayPrep() {
  const today = useToday();
  const [checks, toggle] = useDayChecks('scheduleChecks', today);
  const flavour = flavourFor(today);
  return (
    <Card title="🧑‍🍳 Sunday prep, 90 min" color="#d97706" action={<Count done={SUNDAY_PREP.filter((s) => checks[s.id]).length} total={SUNDAY_PREP.length} />}>
      <P style={{ fontSize: 13 }}>Chicken this week: <strong>{flavour.chicken}</strong><br />In the pan: <strong>{flavour.beef}</strong></P>
      {SUNDAY_PREP.map((step) => (
        <CheckRow key={step.id} checked={checks[step.id]} onToggle={() => toggle(step.id)} name={step.name} detail={step.how} right={step.time} />
      ))}
      <P style={{ fontSize: 12.5, margin: '12px 0 0' }}>{PREP_RULES}</P>
    </Card>
  );
}
