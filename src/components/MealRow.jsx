import { useState } from 'react';
import { C } from '../constants/colors';
import { amounts, nutrition, portionsFor, sauceFor } from '../utils/mealWeek';

// One meal with its numbers for that week. Tapping it shows the amounts and how to make it.
export default function MealRow({ meal, week, children }) {
  const [open, setOpen] = useState(false);
  const { size } = portionsFor(week);
  const { kcal, protein } = nutrition(meal[size]);
  const sauce = meal.sauce && sauceFor(week);
  return (
    <div style={{ padding: '10px 0', borderBottom: `1px solid ${C.divider}`, lineHeight: 1.5 }}>
      <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
        <button
          type="button" aria-expanded={open} onClick={() => setOpen(!open)}
          style={{ flex: 1, minWidth: 0, padding: 0, background: 'none', border: 'none', font: 'inherit', textAlign: 'left', color: C.textPrimary, cursor: 'pointer' }}
        >
          <div style={{ fontSize: 14, fontWeight: 500 }}>{meal.name}&nbsp;<span style={{ color: C.textMuted, fontWeight: 400 }}>{open ? '▾' : '▸'}</span></div>
          <div style={{ fontSize: 12, color: C.textMuted }}>
            {[`${Math.round(kcal / 5) * 5} kcal`, `${Math.round(protein)} g protein`, meal.time].filter(Boolean).join(' · ')}
          </div>
        </button>
        {children}
      </div>
      {open && (
        <div style={{ margin: '8px 0 2px', padding: '10px 12px', background: C.inputBg, borderRadius: 4, fontSize: 13, color: C.textSecondary }}>
          {amounts(meal[size]).map((line) => <div key={line}>{line}</div>)}
          <div style={{ marginTop: 8, color: C.textPrimary }}>{meal.how}</div>
          {sauce && <div style={{ marginTop: 6 }}><strong>Sauce this week, {sauce.name.toLowerCase()}:</strong> {sauce.how}</div>}
        </div>
      )}
      {meal.note && <div style={{ fontSize: 12, color: '#b45309', marginTop: 3 }}>{meal.note}</div>}
    </div>
  );
}
