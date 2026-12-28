import { FONT, MONO } from '../constants/sections';
import { C } from '../constants/colors';

export function Card({ title, color = '#5a7a9c', children, collapsible, expanded, onToggle, action }) {
  const isOpen = !collapsible || expanded;
  return (
    <div style={{
      background: C.cardBg,
      border: `1px solid ${C.cardBorder}`,
      borderLeft: `3px solid ${color}`,
      marginBottom: 20, borderRadius: 6,
      boxShadow: '0 1px 3px rgba(0,0,0,0.04)',
    }}>
      <div
        onClick={collapsible ? onToggle : undefined}
        style={{
          padding: '16px 20px', cursor: collapsible ? 'pointer' : 'default',
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          borderBottom: isOpen ? `1px solid ${C.divider}` : 'none',
        }}
      >
        <h3 style={{ margin: 0, fontSize: 16, fontWeight: 600, color, letterSpacing: '0.02em' }}>{title}</h3>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          {action}
          {collapsible && <span style={{ color: C.textMuted, fontSize: 14 }}>{isOpen ? '▾' : '▸'}</span>}
        </div>
      </div>
      {isOpen && <div style={{ padding: '16px 20px' }}>{children}</div>}
    </div>
  );
}

export function P({ children, style }) {
  return <p style={{ margin: '0 0 12px', fontSize: 14.5, color: C.textSecondary, ...style }}>{children}</p>;
}

export function Ul({ children }) {
  return <ul style={{ margin: '0 0 12px', paddingLeft: 20, fontSize: 14.5, color: C.textSecondary }}>{children}</ul>;
}

export function Li({ children }) {
  return <li style={{ marginBottom: 6 }}>{children}</li>;
}

export function Tag({ children, bg = '#e8e6e0' }) {
  return (
    <span style={{
      display: 'inline-block', background: bg, color: C.textPrimary,
      padding: '2px 10px', borderRadius: 2, fontSize: 12, fontFamily: MONO,
      marginRight: 6, marginBottom: 4,
    }}>{children}</span>
  );
}

export function SectionTitle({ children, color }) {
  return (
    <div style={{ fontSize: 14, fontWeight: 600, color, margin: '16px 0 8px' }}>{children}</div>
  );
}

export function Btn({ onClick, children, style, disabled }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      style={{
        background: 'none', border: `1px solid ${C.cardBorder}`, color: C.textSecondary,
        padding: '8px 16px', fontSize: 13, fontFamily: FONT, borderRadius: 4,
        cursor: disabled ? 'default' : 'pointer', transition: 'all 0.15s',
        opacity: disabled ? 0.5 : 1,
        ...style,
      }}
    >{children}</button>
  );
}

export function CheckBox({ checked }) {
  return (
    <div style={{
      width: 22, height: 22, borderRadius: 3, flexShrink: 0, marginTop: 1, boxSizing: 'border-box',
      border: `1.5px solid ${checked ? C.checkGreen : C.inputBorder}`,
      background: checked ? C.checkBg : 'transparent',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontSize: 13, color: C.checkGreen,
    }}>{checked ? '✓' : ''}</div>
  );
}

// One thing to tick off. The whole row is the button. Without onToggle it is only text.
export function CheckRow({ checked, onToggle, name, detail, right, rightColor = C.textMuted, children }) {
  return (
    <button
      type="button" role="checkbox" aria-checked={!!checked} disabled={!onToggle} onClick={onToggle}
      style={{
        display: 'flex', gap: 10, alignItems: 'flex-start', width: '100%', textAlign: 'left',
        padding: '10px 0', background: 'none', border: 'none', borderBottom: `1px solid ${C.divider}`,
        font: 'inherit', lineHeight: 1.5, color: C.textPrimary, cursor: onToggle ? 'pointer' : 'default',
        opacity: checked ? 0.45 : 1, transition: 'opacity 0.15s',
      }}
    >
      {onToggle && <CheckBox checked={checked} />}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 10 }}>
          <span style={{ fontSize: 14, fontWeight: 500, textDecoration: checked ? 'line-through' : 'none' }}>{name}</span>
          {right && <span style={{ fontSize: 11, fontFamily: MONO, color: rightColor, textAlign: 'right', maxWidth: '45%' }}>{right}</span>}
        </div>
        {detail && <div style={{ fontSize: 12, color: C.textMuted, marginTop: 2 }}>{detail}</div>}
        {children}
      </div>
    </button>
  );
}

export function SmallBtn({ onClick, children, title }) {
  return (
    <button
      type="button" onClick={onClick} title={title}
      style={{
        background: 'none', border: `1px solid ${C.cardBorder}`, color: C.textMuted,
        padding: '3px 10px', fontSize: 11, fontFamily: MONO, borderRadius: 3, cursor: 'pointer', whiteSpace: 'nowrap',
      }}
    >{children}</button>
  );
}

// One sign on a square that is easy to hit: − + ◀ ▶
export function SquareBtn({ label, onClick, disabled, children }) {
  return (
    <button
      type="button" aria-label={label} title={label} disabled={disabled} onClick={onClick}
      style={{
        width: 36, height: 36, flexShrink: 0, padding: 0, borderRadius: 4, border: `1px solid ${C.cardBorder}`, background: C.cardBg,
        color: C.textSecondary, fontSize: 18, lineHeight: 1, cursor: disabled ? 'default' : 'pointer', opacity: disabled ? 0.35 : 1,
      }}
    >{children}</button>
  );
}

// "3/8", green when everything is done
export function Count({ done, total }) {
  return (
    <span style={{ fontSize: 11, fontFamily: MONO, color: done === total ? C.checkGreen : C.textMuted }}>
      {done}/{total}
    </span>
  );
}

// Rows of label and text, for facts and small tables
export function Facts({ rows, color = C.textPrimary, width = 96 }) {
  return rows.map(([label, text]) => (
    <div key={label} style={{ display: 'flex', gap: 10, padding: '7px 0', borderBottom: `1px solid ${C.divider}`, fontSize: 13, lineHeight: 1.5 }}>
      <span style={{ width, flexShrink: 0, fontWeight: 600, color }}>{label}</span>
      <span style={{ color: C.textSecondary, minWidth: 0 }}>{text}</span>
    </div>
  ));
}
