import { useState } from 'react';
import { useCloudSync } from '../hooks/useCloudSync';
import { Card, P } from '../components/shared';
import { MONO } from '../constants/sections';
import { C } from '../constants/colors';

const COLOR = '#d97706';

// ─── Static grocery data ─────────────────────────────────────────────────────

const GROCERY = [
  {
    category: '🥚 Proteins',
    color: '#eb6834',
    items: [
      { id: 'eggs',       name: 'Eggs (large)',                   qty: '18 (1.5 dozen)',  note: '14 dinner + backup' },
      { id: 'rotisserie', name: 'Rotisserie chicken',             qty: '1-2 whole',       note: 'Shred for lunches' },
      { id: 'whey',       name: 'Whey protein isolate',           qty: 'ongoing tub',     note: 'Daily shake', bulk: true },
      { id: 'yogurt',     name: 'Plain Greek yogurt (0% or 2%)',  qty: '1 large tub (1kg)', note: '200g/day dinner' },
      { id: 'salmon',     name: 'Salmon fillets',                 qty: '2 small fillets', note: 'Weekend home meals' },
      { id: 'mackerel',   name: 'Mackerel fillets',               qty: '2 fillets',       note: 'Weekend home meals' },
    ],
  },
  {
    category: '🥬 Fruits & vegetables',
    color: '#16a34a',
    items: [
      { id: 'avocados',     name: 'Avocados',                qty: '4-5',           note: '½/day breakfast' },
      { id: 'bananas',      name: 'Bananas',                 qty: '1 bunch (6-7)', note: 'Pre-workout + snacks' },
      { id: 'grapefruit',   name: 'Grapefruit or oranges',   qty: '7',             note: '1/day dinner' },
      { id: 'apples',       name: 'Apples',                  qty: '2-3',           note: 'Sushi day lunch side' },
      { id: 'fz_straw',     name: 'Frozen strawberries',     qty: '1 bag (600g)',  note: 'Oatmeal topping', bulk: true },
      { id: 'fz_berries',   name: 'Frozen mixed berries',    qty: '1 bag (600g)',  note: 'Daily shake', bulk: true },
      { id: 'fz_veggies',   name: 'Frozen stir-fry veggies', qty: '1 large bag (1kg)', note: 'Sunday batch cook', bulk: true },
      { id: 'kimchi',       name: 'Kimchi',                  qty: '1 jar',         note: 'Burger days / side' },
    ],
  },
  {
    category: '🌾 Grains & carbs',
    color: '#d97706',
    items: [
      { id: 'bread',  name: 'Whole wheat bread', qty: '1 loaf',          note: '2 slices/day breakfast' },
      { id: 'oats',   name: 'Rolled oats',       qty: 'ongoing canister', note: '1 cup/day breakfast', bulk: true },
      { id: 'rice',   name: 'White rice (jasmine/calrose)', qty: 'ongoing bag', note: 'Sunday batch cook', bulk: true },
    ],
  },
  {
    category: '🥜 Nuts, seeds & healthy fats',
    color: '#b45309',
    items: [
      { id: 'walnuts',    name: 'Walnuts',                 qty: '1 bag (200g+)',  note: 'Breakfast topping', bulk: true },
      { id: 'almonds',    name: 'Almonds (raw or roasted)', qty: '1 bag (300g+)', note: 'Snacks + dinner', bulk: true },
      { id: 'mixed_nuts', name: 'Mixed nuts (no salt)',     qty: '1 bag (200g)',   note: 'Dinner handful', bulk: true },
      { id: 'sesame',     name: 'Sesame powder/seeds',      qty: 'ongoing bag',    note: 'Oatmeal topping', bulk: true },
      { id: 'olive_oil',  name: 'Olive oil',                qty: 'ongoing bottle', note: 'Cooking', bulk: true },
      { id: 'sesame_oil', name: 'Sesame oil',               qty: 'ongoing bottle', note: 'Cooking', bulk: true },
    ],
  },
  {
    category: '🥛 Dairy & drinks',
    color: '#2563eb',
    items: [
      { id: 'milk',  name: 'Whole milk', qty: '2L carton', note: 'Daily shake' },
      { id: 'honey', name: 'Honey',      qty: '1 bottle',  note: 'Yogurt drizzle', bulk: true },
    ],
  },
  {
    category: '🧂 Pantry & condiments',
    color: '#6b7280',
    items: [
      { id: 'soy_sauce', name: 'Low sodium soy sauce',      qty: '1 bottle',  note: 'Rice bowl flavor', bulk: true },
      { id: 'salt',      name: 'Salt, pepper, garlic powder', qty: 'ongoing',  note: 'Seasoning', bulk: true },
      { id: 'lemon',     name: 'Lemon or lime',              qty: '2-3',       note: 'Fish / dressings' },
    ],
  },
  {
    category: '📦 Grab-and-go snacks',
    color: '#dc2626',
    items: [
      { id: 'protein_bars', name: 'Protein bars (low sugar)', qty: 'box of 12', note: 'Afternoon snack', bulk: true },
    ],
  },
  {
    category: '🥩 Weekend extras',
    color: '#eb6834',
    items: [
      { id: 'ground_meat', name: 'Lean ground turkey or beef', qty: '~500g',     note: 'Burger Sat/Sun' },
      { id: 'burger_buns', name: 'Whole wheat burger buns',    qty: 'pack of 4', note: 'Burger days' },
      { id: 'cheese',      name: 'Cheese slices (real cheddar)', qty: 'small pack', note: 'Burger topping' },
    ],
  },
];

const SUPPLEMENTS = {
  category: '💊 Supplements',
  color: '#7c3aed',
  items: [
    { id: 'sup_omega3',  name: 'Omega-3 (NutraSea HP)',   qty: '1 bottle',     note: 'Morning — disc inflammation' },
    { id: 'sup_vitd',    name: 'Vitamin D3 2,500 IU',     qty: '1 bottle',     note: 'Morning — bone health' },
    { id: 'sup_k2',      name: 'Vitamin K2 MK-7 (Naka)',  qty: '1 bottle',     note: 'Morning — calcium → bones' },
    { id: 'sup_creat',   name: 'Creatine',                qty: '1 tub',        note: 'In morning shake', bulk: true },
    { id: 'sup_ala',     name: 'Alpha Lipoic Acid 600mg', qty: '1 bottle',     note: 'Mid-morning — nerve repair' },
    { id: 'sup_b12',     name: 'B12 methylcobalamin',     qty: '1 bottle',     note: 'Mid-morning — nerve myelin' },
    { id: 'sup_curc',    name: 'Curcumin + piperine',     qty: '1 bottle',     note: 'Dinner — joint inflammation' },
    { id: 'sup_mag',     name: 'Magnesium glycinate',     qty: '1 bottle',     note: 'Before bed — muscle relaxation' },
    { id: 'sup_preg',    name: 'Pregabalin',              qty: 'As prescribed', note: 'Before bed — nerve pain' },
    { id: 'sup_whey',    name: 'Whey protein isolate',    qty: '1 tub',        note: 'Daily shake + post-workout', bulk: true },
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
  const [checkedItems, setCheckedItems] = useCloudSync('groceryChecklist', {});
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
            fontSize: 11, fontFamily: MONO,
            color: totalChecked > 0 ? COLOR : C.textMuted,
          }}>
            {totalChecked} need buying
          </span>
          <button
            onClick={clearAll}
            style={{
              background: 'none', border: `1px solid ${C.cardBorder}`, color: C.textMuted,
              padding: '3px 10px', fontSize: 11, fontFamily: MONO, borderRadius: 3, cursor: 'pointer',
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
                    background: '#d9770614', padding: '2px 8px', borderRadius: 3,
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
          <div style={{ marginBottom: 8 }}><span style={{ color: C.textPrimary, fontWeight: 600 }}>Sunday main shop:</span> eggs, rotisserie chicken, avocados, bananas, fruit, yogurt, milk, bread</div>
          <div style={{ marginBottom: 8 }}><span style={{ color: C.textPrimary, fontWeight: 600 }}>Wednesday top-up:</span> avocados (if browning), bananas, milk if running low</div>
          <div style={{ marginBottom: 8 }}><span style={{ color: C.textPrimary, fontWeight: 600 }}>T&T sushi days:</span> grab 2× salmon nigiri packs at lunch (no advance buy needed)</div>
          <div><span style={{ color: C.textPrimary, fontWeight: 600 }}>Monthly bulk:</span> oats, rice, whey, nuts, frozen berries/veggies, protein bars, supplements</div>
        </div>
      </Card>
    </>
  );
}
