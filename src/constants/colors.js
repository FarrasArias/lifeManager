// ─── Light-mode color tokens ─────────────────────────────────────────────────
// Central place for all UI colors. Import and use instead of hardcoded hex.

export const C = {
  // Backgrounds
  pageBg:     '#f5f5f0',      // warm off-white page
  cardBg:     '#ffffff',      // card surfaces
  cardBorder: '#e0ddd5',      // card borders
  inputBg:    '#f5f5f0',      // input fields
  inputBorder:'#d4d1c9',      // input borders
  hoverBg:    '#f0efe9',      // hover state
  accentBg:   '#eef6ff',      // highlighted rows

  // Text
  textPrimary:   '#1a1a18',   // headings, main text
  textSecondary: '#5a5850',   // body text, descriptions
  textMuted:     '#8a8880',   // hints, timestamps
  textOnAccent:  '#ffffff',   // text on colored backgrounds

  // Borders & dividers
  divider:     '#eae8e0',     // subtle dividers inside cards
  borderStrong:'#c8c5bc',     // stronger borders

  // Status
  checkGreen:  '#16a34a',     // checked items
  checkBg:     '#16a34a18',   // checked item background
  danger:      '#dc2626',     // errors, warnings
};
