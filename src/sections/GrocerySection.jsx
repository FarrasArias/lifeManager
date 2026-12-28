import { useState } from 'react';
import { useCloudSync } from '../hooks/useCloudSync';
import { Card, P } from '../components/shared';
import { MONO } from '../constants/sections';
import { C } from '../constants/colors';

const COLOR = '#d97706';

// ─── Static grocery data ─────────────────────────────────────────────────────

// Ticks are saved under these ids: only ever add
const GROCERY = [
  {
    category: '🥚 Proteins',
    color: '#eb6834',
    items: [
      { id: 'chicken_thighs', name: 'Chicken thighs, skinless',  qty: '1 kg',            note: 'Sunday prep, 3 boxes + dinner' },
      { id: 'ground_meat', name: 'Lean ground beef or turkey',   qty: '800 g',           note: 'Sunday prep, 3 boxes + spare dinner' },
      { id: 'eggs',       name: 'Eggs (large)',                   qty: '18',              note: '8 boiled, the rest for dinners' },
      { id: 'yogurt',     name: 'Plain Greek yogurt',             qty: '1.5 kg',          note: '200 g a day, fat-free in the cut' },
      { id: 'salmon',     name: 'Salmon fillet',                  qty: '1, about 140 g',  note: 'Tuesday dinner' },
      { id: 'mackerel',   name: 'Mackerel fillet',                qty: '1',               note: 'Friday, unless it is sushi' },
      { id: 'shrimp',     name: 'Frozen shrimp',                  qty: '300 g',           note: 'Monday fried rice', bulk: true },
      { id: 'tofu',       name: 'Firm tofu',                      qty: '1 block',         note: 'Wednesday udon' },
      { id: 'rotisserie', name: 'Rotisserie chicken',             qty: '1',               note: 'Only when there was no prep' },
      { id: 'tuna',       name: 'Canned tuna',                    qty: '3 cans',          note: 'Emergency meal', bulk: true },
      { id: 'whey',       name: 'Whey protein isolate',           qty: 'ongoing tub',     note: '1 scoop a day', bulk: true },
    ],
  },
  {
    category: '🥬 Fruits & vegetables',
    color: '#16a34a',
    items: [
      { id: 'broccoli',     name: 'Broccoli, or pre-cut',    qty: '2 heads',       note: 'Sunday tray' },
      { id: 'bok_choy',     name: 'Bok choy or other greens', qty: '2 bunches',    note: 'Tuesday and Sunday dinner' },
      { id: 'fz_veggies',   name: 'Frozen stir-fry veggies', qty: '1.5 kg',        note: 'Boxes and quick dinners', bulk: true },
      { id: 'edamame',      name: 'Frozen edamame, shelled', qty: '1 bag',         note: 'Fried rice', bulk: true },
      { id: 'fz_berries',   name: 'Frozen mixed berries',    qty: '1 kg',          note: 'Breakfast, Thursday dinner', bulk: true },
      { id: 'fz_straw',     name: 'Frozen strawberries',     qty: '1 bag (600g)',  note: 'Instead of berries', bulk: true },
      { id: 'bananas',      name: 'Bananas',                 qty: '7',             note: 'After training' },
      { id: 'apples',       name: 'Apples',                  qty: '7',             note: 'Afternoon snack' },
      { id: 'grapefruit',   name: 'Mandarins or oranges',    qty: 'a few',         note: 'Instead of apples' },
      { id: 'avocados',     name: 'Avocados',                qty: '2',             note: 'Savoury breakfasts' },
      { id: 'ginger_garlic', name: 'Ginger, garlic, scallions', qty: '1 each',     note: 'Prep and sauces' },
      { id: 'kimchi',       name: 'Kimchi',                  qty: '1 jar',         note: 'Side' },
    ],
  },
  {
    category: '🌾 Grains & carbs',
    color: '#d97706',
    items: [
      { id: 'rice',   name: 'White rice (jasmine/calrose)', qty: '750 g for Sunday, more for dinners', note: 'Buy the big bag', bulk: true },
      { id: 'oats',   name: 'Rolled oats',       qty: '500 g',           note: '70 g a day', bulk: true },
      { id: 'udon',   name: 'Udon',              qty: '2 packs',         note: 'Wednesday' },
      { id: 'bread',  name: 'Whole wheat bread', qty: '1 loaf',          note: 'Savoury breakfasts' },
    ],
  },
  {
    category: '🥜 Nuts, seeds & healthy fats',
    color: '#b45309',
    items: [
      { id: 'walnuts',    name: 'Walnuts',                 qty: '1 bag',          note: 'Breakfast', bulk: true },
      { id: 'almonds',    name: 'Almonds (raw or roasted)', qty: '1 bag',         note: '20 g snack', bulk: true },
      { id: 'mixed_nuts', name: 'Mixed nuts (no salt)',     qty: '1 bag',         note: 'Instead of almonds', bulk: true },
      { id: 'sesame',     name: 'Sesame powder/seeds',      qty: 'ongoing bag',    note: 'Sauces, oats', bulk: true },
      { id: 'olive_oil',  name: 'Olive oil',                qty: 'ongoing bottle', note: 'Cooking', bulk: true },
      { id: 'sesame_oil', name: 'Sesame oil',               qty: 'ongoing bottle', note: 'Sauces', bulk: true },
    ],
  },
  {
    category: '🥛 Dairy & drinks',
    color: '#2563eb',
    items: [
      { id: 'milk',  name: 'Milk',       qty: '4 L',       note: 'Oats and whey' },
      { id: 'honey', name: 'Honey',      qty: '1 bottle',  note: 'Oats and sauces', bulk: true },
    ],
  },
  {
    category: '🧂 Pantry & condiments',
    color: '#6b7280',
    items: [
      { id: 'soy_sauce', name: 'Low sodium soy sauce',      qty: '1 bottle',  note: 'All sauces', bulk: true },
      { id: 'miso',      name: 'Miso',                      qty: '1 tub',     note: 'Miso-honey sauce', bulk: true },
      { id: 'rice_vinegar', name: 'Rice vinegar',           qty: '1 bottle',  note: 'Sauces', bulk: true },
      { id: 'nori',      name: 'Nori',                      qty: '1 pack',    note: 'Tuna and rice', bulk: true },
      { id: 'salt',      name: 'Salt, pepper, garlic powder', qty: 'ongoing',  note: 'Seasoning', bulk: true },
      { id: 'lemon',     name: 'Lemon or lime',              qty: '2-3',       note: 'Fish, week 2 chicken' },
    ],
  },
  {
    category: '📦 Extras',
    color: '#dc2626',
    items: [
      { id: 'protein_bars', name: 'Protein bars (low sugar)', qty: 'box of 12', note: 'For the bag', bulk: true },
      { id: 'burger_buns', name: 'Whole wheat burger buns',    qty: 'pack of 4', note: 'Free meal at home' },
      { id: 'cheese',      name: 'Cheese slices (real cheddar)', qty: 'small pack', note: 'Free meal at home' },
    ],
  },
];

const SUPPLEMENTS = {
  category: '💊 Supplements',
  color: '#7c3aed',
  items: [
    { id: 'sup_psyllium', name: 'Psyllium husk, plain',    qty: '1 bag',        note: 'About 16:00', bulk: true },
    { id: 'sup_creat',   name: 'Creatine',                qty: '1 tub',        note: 'Breakfast', bulk: true },
    { id: 'sup_vitd',    name: 'Vitamin D3 2,500 IU',     qty: '1 bottle',     note: 'Breakfast' },
    { id: 'sup_k2',      name: 'Vitamin K2 MK-7 (Naka)',  qty: '1 bottle',     note: 'Breakfast' },
    { id: 'sup_omega3',  name: 'Omega-3 (NutraSea HP)',   qty: '1 bottle',     note: 'Breakfast, the dose you tolerate' },
    { id: 'sup_ala',     name: 'Alpha Lipoic Acid 600mg', qty: '1 bottle',     note: 'Mid-morning' },
    { id: 'sup_b12',     name: 'B12 methylcobalamin',     qty: '1 bottle',     note: 'Mid-morning' },
    { id: 'sup_whey',    name: 'Whey protein isolate',    qty: '1 tub',        note: 'After training', bulk: true },
    { id: 'sup_curc',    name: 'Curcumin + piperine',     qty: 'finish this one', note: 'Dinner. The first one to drop' },
    { id: 'sup_mag',     name: 'Magnesium glycinate',     qty: '1 bottle',     note: 'Before bed' },
    { id: 'sup_preg',    name: 'Pregabalin',              qty: 'As prescribed', note: 'Before bed' },
  ],
};

const HOUSEHOLD = {
  category: '🏠 Household',
  color: '#6b7280',
  items: [
    { id: 'house_tp',       name: 'Toilet paper',     qty: 'pack',  note: '' },
    { id: 'house_serum',    name: 'Hair serum',        qty: '1',     note: '' },
    { id: 'house_soap',     name: 'Soap / body wash',  qty: '1',     note: '' },
    { id: 'house_kpaper',   name: 'Kitchen paper',     qty: 'pack',  note: '' },
    { id: 'house_tooth',    name: 'Toothpaste',        qty: '1',     note: '' },
    { id: 'house_shampoo',  name: 'Shampoo',           qty: '1',     note: '' },
    { id: 'house_deterg',   name: 'Dish soap',         qty: '1',     note: '' },
    { id: 'house_laundry',  name: 'Laundry detergent', qty: '1',     note: '' },
    { id: 'house_sponge',   name: 'Sponges',           qty: 'pack',  note: '' },
    { id: 'house_trash',    name: 'Trash bags',        qty: 'box',   note: '' },
  ],
};

const ALL_SECTIONS = [...GROCERY, SUPPLEMENTS, HOUSEHOLD];

// ─── Component ───────────────────────────────────────────────────────────────

function CheckItem({ item, checked, onToggle, sectionColor }) {
  return (
    <div
      onClick={onToggle}
      style={{
        display: 'flex', gap: 10, alignItems: 'flex-start',
        padding: '9px 0', cursor: 'pointer',
        opacity: checked ? 0.4 : 1, transition: 'opacity 0.15s',
        borderBottom: `1px solid ${C.divider}`,
      }}
    >
      <div style={{
        width: 20, height: 20, borderRadius: 3, flexShrink: 0, marginTop: 1,
        border: `1.5px solid ${checked ? '#16a34a' : C.inputBorder}`,
        background: checked ? '#16a34a14' : 'transparent',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: 12, color: '#16a34a',
      }}>
        {checked ? '✓' : ''}
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{
          fontSize: 14, color: checked ? C.textMuted : C.textPrimary,
          textDecoration: checked ? 'line-through' : 'none',
        }}>
          {item.name}
        </div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 2 }}>
          <span style={{ fontSize: 11, fontFamily: MONO, color: sectionColor }}>{item.qty}</span>
          {item.note && <span style={{ fontSize: 11, color: C.textMuted }}>— {item.note}</span>}
          {item.bulk && <span style={{ fontSize: 10, fontFamily: MONO, padding: '1px 6px', background: C.inputBg, color: C.textMuted, borderRadius: 2, border: `1px solid ${C.divider}` }}>monthly</span>}
        </div>
      </div>
    </div>
  );
}

export default function GrocerySection() {
  const [checkedItems, setCheckedItems] = useCloudSync('groceryChecklist');
  const [collapsed, setCollapsed] = useState({});

  const toggleCheck = (id) => {
    setCheckedItems(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleSection = (cat) => {
    setCollapsed(prev => ({ ...prev, [cat]: !prev[cat] }));
  };

  const clearSection = (section, e) => {
    e.stopPropagation();
    setCheckedItems(prev => {
      const copy = { ...prev };
      section.items.forEach(item => { delete copy[item.id]; });
      return copy;
    });
  };

  const clearAll = () => setCheckedItems({});

  const allItems = ALL_SECTIONS.flatMap(s => s.items);
  const totalChecked = allItems.filter(i => checkedItems[i.id]).length;

  return (
    <>
      <Card title="Shopping List" color={COLOR} action={
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{
            fontSize: 11, fontFamily: MONO, whiteSpace: 'nowrap',
            color: totalChecked > 0 ? COLOR : C.textMuted,
          }}>
            {totalChecked} need buying
          </span>
          <button
            onClick={clearAll}
            style={{
              background: 'none', border: `1px solid ${C.cardBorder}`, color: C.textMuted,
              padding: '3px 10px', fontSize: 11, fontFamily: MONO, borderRadius: 3, cursor: 'pointer', whiteSpace: 'nowrap',
            }}
          >clear all</button>
        </div>
      }>
        <P>Check items when they run out — your shopping list builds itself. Items stay checked until you clear them after buying. Monthly items are tagged.</P>
      </Card>

      {ALL_SECTIONS.map(section => {
        const isCollapsed = collapsed[section.category];
        const sectionChecked = section.items.filter(i => checkedItems[i.id]).length;

        return (
          <Card key={section.category} title={section.category} color={section.color}
            collapsible expanded={!isCollapsed}
            onToggle={() => toggleSection(section.category)}
            action={
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                {sectionChecked > 0 && (
                  <span style={{
                    fontSize: 11, fontFamily: MONO, color: COLOR,
                    background: '#d9770614', padding: '2px 8px', borderRadius: 3, whiteSpace: 'nowrap',
                  }}>
                    {sectionChecked} to buy
                  </span>
                )}
                {sectionChecked > 0 && (
                  <button
                    onClick={(e) => clearSection(section, e)}
                    style={{
                      background: 'none', border: `1px solid ${C.cardBorder}`, color: C.textMuted,
                      padding: '2px 8px', fontSize: 10, fontFamily: MONO, borderRadius: 3, cursor: 'pointer',
                    }}
                  >bought</button>
                )}
              </div>
            }
          >
            {section.items.map(item => (
              <CheckItem
                key={item.id}
                item={item}
                checked={!!checkedItems[item.id]}
                onToggle={() => toggleCheck(item.id)}
                sectionColor={section.color}
              />
            ))}
          </Card>
        );
      })}

      <Card title="🛒 Shopping strategy" color="#6b7280">
        <div style={{ fontSize: 13, color: C.textSecondary, lineHeight: 1.7 }}>
          <div style={{ marginBottom: 8 }}><span style={{ color: C.textPrimary, fontWeight: 600 }}>Saturday after the gym:</span> the whole list, so Sunday is only for cooking</div>
          <div style={{ marginBottom: 8 }}><span style={{ color: C.textPrimary, fontWeight: 600 }}>Wednesday, if you need it:</span> bananas, greens, milk</div>
          <div><span style={{ color: C.textPrimary, fontWeight: 600 }}>Monthly:</span> rice, oats, whey, nuts, frozen food, sauces, supplements</div>
        </div>
      </Card>
    </>
  );
}
