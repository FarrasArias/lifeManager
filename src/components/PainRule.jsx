import { Card } from './shared';
import { C } from '../constants/colors';

const RULE = [
  ['#16a34a', 'Go', '0–2 out of 10 during, and back to normal the next day', 'Progress as planned'],
  ['#d97706', 'Hold', '3 out of 10, or still raised 24 hours later', 'Same weight, a third fewer sets, no progress this week'],
  ['#dc2626', 'Stop', '4 or more, or pain or tingling spreading down the arm or leg', 'End that exercise, use the swap, tell your physio'],
];

// The doctor's limit: 2-3 out of 10, during the exercise and for 24 hours after it
export default function PainRule({ color }) {
  return (
    <Card title="The pain rule" color={color}>
      {RULE.map(([dot, name, feel, act]) => (
        <div key={name} style={{ display: 'flex', gap: 10, padding: '8px 0', borderBottom: `1px solid ${C.divider}`, fontSize: 13, lineHeight: 1.5 }}>
          <span style={{ width: 50, flexShrink: 0, fontWeight: 600, color: dot }}>● {name}</span>
          <span style={{ color: C.textSecondary }}>{feel}. <strong style={{ color: C.textPrimary }}>{act}.</strong></span>
        </div>
      ))}
      <div style={{ fontSize: 13, color: C.textSecondary, marginTop: 10, lineHeight: 1.5 }}>
        <strong style={{ color: C.danger }}>Go to emergency</strong> for loss of bladder or bowel control, numbness between the legs, weakness in both legs or weakness that gets worse quickly. The same goes for new clumsy hands or unsteady walking.
      </div>
    </Card>
  );
}
