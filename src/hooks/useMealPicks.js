import { useCloudSync } from './useCloudSync';
import { picksFor, withPick, withStandardWeek } from '../utils/mealWeek';

const MOST = 9;

// How often each meal is made in the week that starts that Saturday: { mealId: times }
export function useMealPicks(week) {
  const [saved, setSaved] = useCloudSync('mealPicks');
  const change = (id, by) => setSaved((prev) => {
    const now = picksFor(prev, week)[id] ?? 0;
    return withPick(prev, week, id, Math.min(Math.max(now + by, 0), MOST));
  });
  const reset = () => setSaved((prev) => withStandardWeek(prev, week));
  return [picksFor(saved, week), change, reset];
}
