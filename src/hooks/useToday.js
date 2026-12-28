import { useEffect, useState } from 'react';
import { localDate } from '../utils/dates';

// Today's date, also when the app has been left open overnight.
export function useToday() {
  const [today, setToday] = useState(() => localDate());
  useEffect(() => {
    const check = () => setToday(localDate());
    const timer = setInterval(check, 60000);
    document.addEventListener('visibilitychange', check);
    return () => {
      clearInterval(timer);
      document.removeEventListener('visibilitychange', check);
    };
  }, []);
  return today;
}
