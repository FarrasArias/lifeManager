export const SECTIONS = [
  { id: 'overview',  title: 'Overview',        icon: '◉', color: '#5a7a9c' },
  { id: 'pain',      title: 'Daily Tracker',   icon: '◑', color: '#e54d87' },
  { id: 'ailments',  title: 'Ailments',        icon: '✦', color: '#0d9488' },
  { id: 'gym',       title: 'Gym Tracker',     icon: '⬡', color: '#2563eb' },
  { id: 'physio',    title: 'Physio Tracker',   icon: '✛', color: '#e56b4a' },
  { id: 'supps',     title: 'Supplements',      icon: '💊', color: '#7c3aed' },
  { id: 'dsched',    title: 'Daily Schedule',   icon: '◶', color: '#2563eb' },
  { id: 'food',      title: 'Food Plan',        icon: '🍱', color: '#d97706' },
  { id: 'grocery',   title: 'Grocery List',     icon: '◫', color: '#d97706' },
  { id: 'meditate', title: 'Meditation',       icon: '🧘', color: '#7c3aed' },
  { id: 'guitar',   title: 'Guitar',           icon: '🎸', color: '#b45309' },
];

export const NAV_GROUPS = [
  {
    id: 'overview',
    label: 'Overview',
    icon: '◉',
    color: '#5a7a9c',
    direct: 'overview',
  },
  {
    id: 'trackers',
    label: 'Trackers',
    icon: '◑',
    color: '#e54d87',
    sections: [
      { id: 'pain',    title: 'Daily Tracker'  },
      { id: 'gym',     title: 'Gym Tracker'    },
      { id: 'physio',  title: 'Physio Tracker' },
      { id: 'supps',   title: 'Supplements'    },
      { id: 'dsched',  title: 'Daily Schedule' },
      { id: 'food',    title: 'Food Plan'      },
      { id: 'grocery', title: 'Grocery List'   },
      { id: 'meditate', title: 'Meditation'   },
    ],
  },
  {
    id: 'reference',
    label: 'Reference',
    icon: '✦',
    color: '#0d9488',
    sections: [
      { id: 'ailments', title: 'Ailments & Conditions' },
      { id: 'guitar',   title: 'Guitar Guide' },
    ],
  },
];

export const FONT = `'Georgia', 'Times New Roman', serif`;
export const MONO = `'Courier New', monospace`;
