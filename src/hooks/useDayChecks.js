import { useCloudSync } from './useCloudSync';

// The ticks of one day, saved as { date: { itemId: true } }.
export function useDayChecks(key, date) {
  const [all, setAll] = useCloudSync(key);
  const toggle = (id) => setAll((prev) => ({
    ...prev, [date]: { ...prev[date], [id]: !prev[date]?.[id] },
  }));
  const clear = () => setAll((prev) => ({ ...prev, [date]: {} }));
  return [all[date] ?? {}, toggle, clear];
}
