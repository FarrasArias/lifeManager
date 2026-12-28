import { Card, CheckRow, Count, P } from './shared';
import { useDayChecks } from '../hooks/useDayChecks';
import { useMealPicks } from '../hooks/useMealPicks';
import { useToday } from '../hooks/useToday';
import { PREP_RULES } from '../constants/food';
import { foodWeek, sundayPrep } from '../utils/mealWeek';

export default function SundayPrep() {
  const today = useToday();
  const week = foodWeek(today);
  const [picks] = useMealPicks(week);
  const [checks, toggle] = useDayChecks('scheduleChecks', today);
  const steps = sundayPrep(picks, week);
  return (
    <Card title="🧑‍🍳 Sunday prep, 90 min" color="#d97706" action={<Count done={steps.filter((s) => checks[s.id]).length} total={steps.length} />}>
      {steps.map((step) => (
        <CheckRow key={step.id} checked={checks[step.id]} onToggle={() => toggle(step.id)} name={step.name} detail={step.how} right={step.time} />
      ))}
      <P style={{ fontSize: 12.5, margin: '12px 0 0' }}>{PREP_RULES}</P>
    </Card>
  );
}
