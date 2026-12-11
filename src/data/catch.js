/*
  The catch board. Prices are per 100 g of whole fish, before cooking.
  `styles` lists the preparations the kitchen will do for that fish.
  Daily stock is generated in lib/catch.js so the board changes from day to day.
*/

export const preparations = [
  { id: 'tawa', name: 'Tawa fry', note: 'Rava crust, iron tawa', minutes: 14, extra: 0 },
  { id: 'pollichathu', name: 'Pollichathu', note: 'Roasted in banana leaf', minutes: 22, extra: 120 },
  { id: 'gassi', name: 'Gassi curry', note: 'Red coconut gravy', minutes: 18, extra: 90 },
  { id: 'grill', name: 'Charcoal grill', note: 'Kokum butter, curry leaf', minutes: 20, extra: 60 },
  { id: 'ghee-roast', name: 'Ghee roast', note: 'Byadgi chilli and ghee', minutes: 18, extra: 110 },
]

export const fish = [
  {
    id: 'seer',
    name: 'Seer fish',
    local: 'Anjal · Neymeen',
    harbour: 'Mangaluru',
    per100: 210,
    min: 250,
    max: 1000,
    step: 50,
    styles: ['tawa', 'gassi', 'grill'],
    note: 'Firm, meaty steaks. The coast’s favourite.',
  },
  {
    id: 'pomfret',
    name: 'Silver pomfret',
    local: 'Paplet · Avoli',
    harbour: 'Karwar',
    per100: 240,
    min: 300,
    max: 800,
    step: 50,
    styles: ['tawa', 'pollichathu', 'grill'],
    note: 'Sweet, delicate, cooked whole.',
  },
  {
    id: 'prawns',
    name: 'Tiger prawns',
    local: 'Sungta · Chemmeen',
    harbour: 'Karwar',
    per100: 260,
    min: 250,
    max: 1000,
    step: 50,
    styles: ['tawa', 'gassi', 'ghee-roast', 'grill'],
    note: 'Head-on, deveined, about 6 to a 250 g portion.',
  },
  {
    id: 'crab',
    name: 'Mud crab',
    local: 'Kurle · Njandu',
    harbour: 'Kundapura',
    per100: 180,
    min: 500,
    max: 1200,
    step: 100,
    styles: ['ghee-roast', 'gassi'],
    note: 'Live until it goes in the pot. Messy, worth it.',
  },
  {
    id: 'pearlspot',
    name: 'Pearl spot',
    local: 'Karimeen',
    harbour: 'Kuttanad backwaters',
    per100: 220,
    min: 300,
    max: 600,
    step: 50,
    styles: ['pollichathu', 'tawa'],
    note: 'Backwater fish, best in banana leaf.',
  },
  {
    id: 'mackerel',
    name: 'Indian mackerel',
    local: 'Bangda · Ayala',
    harbour: 'Malpe',
    per100: 95,
    min: 250,
    max: 750,
    step: 50,
    styles: ['tawa', 'gassi', 'grill'],
    note: 'Oily, bold, brilliant with Malvani masala.',
  },
]
