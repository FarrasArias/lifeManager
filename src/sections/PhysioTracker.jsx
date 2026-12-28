import { useState } from 'react';
import PainRule from '../components/PainRule';
import { Card, CheckRow, Count, Facts, P } from '../components/shared';
import { useCloudSync } from '../hooks/useCloudSync';
import { useDayChecks } from '../hooks/useDayChecks';
import { useToday } from '../hooks/useToday';
import { BREAKS, EVENING_SESSIONS, EVENING_SET, MORNING_SET } from '../constants/dailySets';
import { cardioOn, WEEK, WEEK_ORDER, weekday } from '../constants/plan';
import { MONO } from '../constants/sections';
import { C } from '../constants/colors';

const COLOR = '#ea580c';

function uid() { return Math.random().toString(36).slice(2, 8); }

// ── The week ────────────────────────────────────────────────────────────────
const ROTATION = [
  { label: 'Elbow, neck',  color: '#ea580c', days: [6, 1, 3] },
  { label: 'Back, core',   color: '#7c3aed', days: [0, 2, 3] },
  { label: 'Legs, glutes', color: '#16a34a', days: [0, 3, 5] },
  { label: 'Cardio, walk', color: '#2563eb', days: [6, 2, 4, 5] },
];

function RotationTable({ today, selected, onSelect }) {
  return (
    <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12, fontFamily: MONO }}>
      <thead>
        <tr>
          <th />
          {WEEK_ORDER.map((d) => (
            <th key={d} style={{ padding: 0 }}>
              <button
                type="button" aria-pressed={d === selected} aria-label={WEEK[d].name} onClick={() => onSelect(d)}
                style={{
                  width: '100%', padding: '8px 0', background: 'none', border: 'none', cursor: 'pointer', font: 'inherit',
                  borderBottom: `2px solid ${d === selected ? COLOR : 'transparent'}`,
                  color: d === selected ? C.textPrimary : d === today ? COLOR : C.textMuted, fontWeight: d === today ? 700 : 400,
                }}
              >{WEEK[d].name.slice(0, 2)}</button>
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {ROTATION.map((row) => (
          <tr key={row.label}>
            <td style={{ padding: '5px 4px 5px 0', color: row.color, fontSize: 11, whiteSpace: 'nowrap' }}>{row.label}</td>
            {WEEK_ORDER.map((d) => (
              <td key={d} style={{ textAlign: 'center', color: row.days.includes(d) ? row.color : C.borderStrong }}>
                {row.days.includes(d) ? '●' : '·'}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function sessionFor(day, date) {
  const { gym, evening, elbow, title } = WEEK[day];
  if (gym) {
    return [
      { id: 'warmup', name: 'Warm-up with chin tucks and nerve glides', dose: '10 min' },
      { id: 'gym', name: `Gym: ${title}`, dose: elbow ? '60 min' : '65 min', how: 'Exercises and weights are in the Gym Tracker' },
      ...(elbow ? [{ id: 'elbow_block', name: 'Elbow and neck block', dose: '12–15 min', how: 'Also in the Gym Tracker, under the day\'s exercises' }] : []),
    ];
  }
  const cardio = cardioOn(date);
  return EVENING_SESSIONS[evening ?? 'thu'].map((item) => (item.id === 'cardio'
    ? { ...item, dose: cardio.session, how: [item.how, cardio.extra].filter(Boolean).join('. ') }
    : item));
}

// ── Checklists ──────────────────────────────────────────────────────────────
function Checklist({ items, checks, onToggle }) {
  return items.map((item) => (
    <CheckRow
      key={item.id} name={item.name} detail={item.how} right={item.dose} rightColor={COLOR}
      checked={onToggle && checks[item.id]} onToggle={onToggle && (() => onToggle(item.id))}
    />
  ));
}

function DailySet({ set, checks, onToggle, startOpen }) {
  const [open, setOpen] = useState(startOpen);
  return (
    <Card title={`${set.title}, ${set.minutes} min`} color={COLOR} collapsible expanded={open} onToggle={() => setOpen(!open)}
      action={<Count done={set.items.filter((item) => checks[item.id]).length} total={set.items.length} />}>
      <P style={{ fontSize: 13 }}>{set.note}</P>
      <Checklist items={set.items} checks={checks} onToggle={onToggle} />
    </Card>
  );
}

// ── Notes ───────────────────────────────────────────────────────────────────
const NOTE_SECTIONS = [
  { key: 'elbow', title: '💪  Elbow / Hands' },
  { key: 'neck',  title: '🦴  Neck / Upper Back' },
  { key: 'core',  title: '🫁  Core' },
  { key: 'legs',  title: '🦵  Legs / Glutes' },
];

const inputStyle = {
  background: C.inputBg, border: `1px solid ${C.inputBorder}`, color: C.textPrimary,
  padding: '7px 10px', fontSize: 13, fontFamily: MONO,
  borderRadius: 3, outline: 'none', width: '100%', boxSizing: 'border-box',
};

function smallBtn(color) {
  return {
    background: 'none', border: `1px solid ${color}44`,
    color, width: 26, height: 26, borderRadius: 3,
    cursor: 'pointer', fontSize: 14,
    display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
  };
}

function NoteItem({ note, onSave, onRemove }) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(note.text);

  const edit = () => { setDraft(note.text); setEditing(true); };
  const save = () => {
    const trimmed = draft.trim();
    if (trimmed) onSave(trimmed);
    setEditing(false);
  };

  if (editing) {
    return (
      <div style={{ display: 'flex', gap: 6, alignItems: 'flex-start', padding: '6px 0' }}>
        <textarea
          autoFocus value={draft}
          onChange={e => setDraft(e.target.value)}
          onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); save(); } if (e.key === 'Escape') setEditing(false); }}
          rows={2}
          style={{ ...inputStyle, resize: 'vertical', minHeight: 40 }}
        />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4, flexShrink: 0 }}>
          <button onClick={save} style={smallBtn('#16a34a')} title="Save">✓</button>
          <button onClick={() => setEditing(false)} style={smallBtn(C.textMuted)} title="Cancel">✕</button>
        </div>
      </div>
    );
  }

  return (
    <div style={{
      display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8,
      padding: '8px 0', borderBottom: `1px solid ${C.divider}`,
    }}>
      <div
        onClick={edit}
        style={{ flex: 1, minWidth: 0, overflowWrap: 'anywhere', fontSize: 13, color: C.textSecondary, cursor: 'pointer', whiteSpace: 'pre-wrap', lineHeight: 1.5 }}
      >
        {note.text}
      </div>
      <div style={{ display: 'flex', gap: 4, flexShrink: 0 }}>
        <button onClick={edit} style={smallBtn('#2563eb')} title="Edit">✎</button>
        <button onClick={() => { if (window.confirm('Delete this note?')) onRemove(); }} style={smallBtn('#dc2626')} title="Delete">−</button>
      </div>
    </div>
  );
}

function NotesSection({ title, notes = [], onChange }) {
  const [input, setInput] = useState('');

  const addNote = () => {
    const trimmed = input.trim();
    if (!trimmed) return;
    onChange((items) => [...items, { id: uid(), text: trimmed }]);
    setInput('');
  };

  return (
    <Card title={title} color={COLOR}>
      {notes.length === 0 && (
        <div style={{ fontSize: 13, color: C.textMuted, fontFamily: MONO, padding: '4px 0 8px' }}>
          No notes yet. Add exercises, observations or physio instructions below.
        </div>
      )}
      {notes.map(note => (
        <NoteItem
          key={note.id}
          note={note}
          onSave={(text) => onChange((items) => items.map(n => (n.id === note.id ? { ...n, text } : n)))}
          onRemove={() => onChange((items) => items.filter(n => n.id !== note.id))}
        />
      ))}
      <div style={{ display: 'flex', gap: 6, marginTop: 12 }}>
        <textarea
          value={input}
          placeholder="Add a note…"
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); addNote(); } }}
          rows={1}
          style={{ ...inputStyle, resize: 'vertical', minHeight: 36 }}
        />
        <button
          onClick={addNote}
          disabled={!input.trim()}
          style={{
            background: COLOR + '14', border: `1px solid ${COLOR}55`, color: COLOR,
            padding: '7px 14px', fontSize: 12, fontFamily: MONO,
            borderRadius: 3, cursor: input.trim() ? 'pointer' : 'default',
            opacity: input.trim() ? 1 : 0.4, flexShrink: 0, alignSelf: 'flex-end',
          }}
        >+ Add</button>
      </div>
    </Card>
  );
}

// The list the user typed in until 20 August, which an earlier update of the app had hidden
function EarlierList() {
  const [program] = useCloudSync('physioProgram');
  const [open, setOpen] = useState(false);
  const rows = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'].filter((day) => program[day]?.length).map((day) => [
    day[0].toUpperCase() + day.slice(1),
    program[day].map((ex) => <div key={ex.id}>{ex.name}, {ex.sets} × {ex.reps}{ex.description && `. ${ex.description}`}</div>),
  ]);
  if (!rows.length) return null;
  return (
    <Card title="Your physio list until 20 August" color="#6b7280" collapsible expanded={open} onToggle={() => setOpen(!open)}>
      <Facts rows={rows} width={36} />
    </Card>
  );
}

// ── Main component ──────────────────────────────────────────────────────────
export default function PhysioTracker() {
  const date = useToday();
  const today = weekday(date);
  const [physioNotes, setPhysioNotes] = useCloudSync('physioNotes');
  const [checks, toggle] = useDayChecks('physioChecklist', date);
  const [picked, setPicked] = useState(null); // a weekday, or null for today
  const [morning] = useState(() => new Date().getHours() < 14);
  const day = picked ?? today;
  const session = sessionFor(day, date);

  return (
    <>
      <Card title="Your week" color={COLOR}>
        <RotationTable today={today} selected={day} onSelect={setPicked} />
        <P style={{ fontSize: 13, margin: '12px 0 0' }}>Hands, nerves and stretches are daily, in the morning and evening sets. The elbow always gets a day off between blocks.</P>
      </Card>

      <Card title={`${WEEK[day].name}: ${WEEK[day].title}`} color={COLOR} action={day === today && (
        <Count done={session.filter((item) => checks[item.id]).length} total={session.length} />
      )}>
        <Checklist items={session} checks={checks} onToggle={day === today ? toggle : undefined} />
        {day !== today && <P style={{ fontSize: 12, margin: '10px 0 0' }}>You can tick this off on {WEEK[day].name}.</P>}
      </Card>

      <DailySet set={MORNING_SET} checks={checks} onToggle={toggle} startOpen={morning} />
      <DailySet set={EVENING_SET} checks={checks} onToggle={toggle} startOpen={!morning} />

      <Card title="Every hour of sitting, 60–90 seconds" color={COLOR}>
        {BREAKS.map(([name, what]) => (
          <div key={name} style={{ display: 'flex', gap: 10, padding: '7px 0', borderBottom: `1px solid ${C.divider}`, fontSize: 13 }}>
            <strong style={{ color: COLOR }}>{name}</strong><span style={{ color: C.textSecondary }}>{what}</span>
          </div>
        ))}
        <P style={{ fontSize: 13, margin: '12px 0 0' }}>Rotate them. At the keyboard: wrists straight and floating, forearms supported, screen at eye level. That is when your fingers tingle.</P>
      </Card>

      <PainRule color={COLOR} />

      <Card title="At the clinic" color={COLOR}>
        <P style={{ margin: 0 }}>From the doctor's note: currents and heat for the left elbow, muscle release for forearms, neck and trapezius, and maybe needle electrolysis or shockwave. Book it on a Tuesday or Friday, where it replaces the evening session. Nobody should press on the palm side of your wrists.</P>
      </Card>

      {NOTE_SECTIONS.map(({ key, title }) => (
        <NotesSection
          key={key} title={title} notes={physioNotes[key]}
          onChange={(update) => setPhysioNotes(prev => ({ ...prev, [key]: update(prev[key] ?? []) }))}
        />
      ))}
      <EarlierList />
    </>
  );
}
