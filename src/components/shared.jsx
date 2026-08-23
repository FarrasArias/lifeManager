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
