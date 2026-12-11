/*
  KADAL Coastal Kitchen is a fictional restaurant.
  Every name, price, review, figure and contact detail below is sample content.
*/

export const brand = {
  name: 'KADAL',
  full: 'KADAL Coastal Kitchen',
  tagline: 'The west coast, cooked by the tide.',
  city: 'Bengaluru',
}

export const navLinks = [
  { id: 'menu', label: 'Menu' },
  { id: 'catch', label: "Today's catch" },
  { id: 'coast', label: 'The coast' },
  { id: 'events', label: 'Tables & events' },
  { id: 'visit', label: 'Visit' },
]

/* Unsplash photo ids (see SmartImage). Replace with the restaurant's own photography. */
export const photos = {
  hero: '1615141982883-c7ad0e69fd62',
  heroPlate: '1574484284002-952d92456975',
  heroLeaf: '1625398407796-82650a8c135f',
  kitchen: '1600565193348-f74bd3c7ccdf',
  prep: '1551218808-94e220e084d2',
  room: '1555396273-367ea4eb4db5',
  verandah: '1559339352-11d035aa65de',
  supper: '1414235077428-338989a2e8c0',
}

export const marquee = ['Ratnagiri', 'Malvan', 'Goa', 'Karwar', 'Udupi', 'Mangaluru', 'Kasaragod', 'Kozhikode', 'Kochi', 'Alappuzha']

export const stats = [
  { value: 1180, label: 'km of coastline on the menu' },
  { value: 6, label: 'a.m. — when the catch arrives' },
  { value: 42, label: 'recipes from home kitchens' },
  { value: 4.8, decimals: 1, label: 'Google rating · 2,310 reviews' },
]

export const contact = {
  phone: '+91 80 4718 2290',
  phoneHref: 'tel:+918047182290',
  whatsapp: '918047182290',
  email: 'tables@kadal-kitchen.example',
  address: '14, 5th Cross, 6th Block, Koramangala, Bengaluru 560095',
  mapsHref: 'https://maps.google.com/?q=Koramangala+6th+Block+Bengaluru',
  instagram: 'https://instagram.com/',
}

/*
  Service windows by weekday (0 = Sunday). Hours are decimal, 15.5 = 3:30 pm.
  Monday is the weekly day off.
*/
export const hours = {
  0: { lunch: [12, 16], dinner: [19, 23] },
  1: null,
  2: { lunch: [12, 15.5], dinner: [19, 23] },
  3: { lunch: [12, 15.5], dinner: [19, 23] },
  4: { lunch: [12, 15.5], dinner: [19, 23] },
  5: { lunch: [12, 15.5], dinner: [19, 23.5] },
  6: { lunch: [12, 16], dinner: [19, 23.5] },
}

export const DAY_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']

export const seating = [
  { id: 'room', label: 'Dining room', note: 'Fans, tiled floor, the full buzz', max: 12 },
  { id: 'verandah', label: 'Verandah', note: 'Open-air under the tamarind tree', max: 8 },
  { id: 'counter', label: "Chef's counter", note: 'Watch the tawa. Up to 4 guests', max: 4 },
]

export const coastStops = [
  {
    id: 'konkan',
    name: 'Konkan',
    towns: 'Ratnagiri · Malvan',
    x: 118,
    y: 70,
    story:
      'Kokum, dried coconut and a heavy hand with red chilli. Malvani masala is roasted dark and ground on stone, so the curries come out brick-red and smoky.',
    signature: 'Malvani bangda fry',
    ingredient: 'Kokum',
    photo: '1599487488170-d11ec9c172f0',
  },
  {
    id: 'goa',
    name: 'Goa',
    towns: 'Panaji · Margao',
    x: 140,
    y: 170,
    story:
      'Portuguese vinegar meets Konkani coconut. Recheado paste, toddy vinegar and sweet onions — sour, hot and rich all at once.',
    signature: 'Prawn balchão',
    ingredient: 'Toddy vinegar',
    photo: '1565680018434-b513d5e5fd47',
  },
  {
    id: 'mangaluru',
    name: 'Tulu Nadu',
    towns: 'Udupi · Mangaluru',
    x: 168,
    y: 268,
    story:
      'Byadgi chilli for colour, not just heat, and ghee for everything. Gassi curries, neer dosa thin as muslin and the famous ghee roast.',
    signature: 'Crab ghee roast',
    ingredient: 'Byadgi chilli',
    photo: '1596797038530-2c107229654b',
  },
  {
    id: 'malabar',
    name: 'Malabar & Kerala',
    towns: 'Kozhikode · Kochi',
    x: 206,
    y: 372,
    story:
      'Coconut oil, curry leaves and fish wrapped in banana leaf. Slow claypot curries soured with kudampuli, and biryani perfumed with short-grain kaima rice.',
    signature: 'Karimeen pollichathu',
    ingredient: 'Kudampuli',
    photo: '1625398407796-82650a8c135f',
  },
]

export const reviews = [
  {
    quote:
      'The crab ghee roast tasted exactly like the one my grandmother made in Mangaluru. I did not expect to cry in Koramangala on a Tuesday.',
    name: 'Shwetha R.',
    meta: 'Google review',
    rating: 5,
  },
  {
    quote:
      'Pick the fish off the board, pick how it is cooked, and it arrives fifteen minutes later still sizzling. The pomfret tawa fry is the move.',
    name: 'Arjun M.',
    meta: 'Zomato review',
    rating: 5,
  },
  {
    quote:
      'Sunday banana-leaf lunch for eight, everyone pre-ordered on the site, zero waiting. Staff explained every dish without making us feel like tourists.',
    name: 'Fathima K.',
    meta: 'Google review',
    rating: 5,
  },
  {
    quote:
      'Proper sol kadhi, proper neer dosa and a vegetarian menu that is not an afterthought. The jackfruit sukka is a revelation.',
    name: 'Rohan D.',
    meta: 'Google review',
    rating: 4,
  },
]

export const events = [
  {
    id: 'sadya',
    when: 'Every Sunday · 12–4 pm',
    title: 'Banana-leaf Sunday',
    body: 'Twenty-two items served on the leaf, refilled until you fold it. Vegetarian and seafood versions.',
    price: 1150,
    unit: 'per guest',
    photo: '1625398407796-82650a8c135f',
  },
  {
    id: 'crab',
    when: 'Monsoon · 4 Jul – 31 Aug',
    title: 'Crab season',
    body: 'Mud crab from Karwar, four ways: ghee roast, pepper fry, gassi and a Malvani masala for the brave.',
    price: 1890,
    unit: 'per crab, serves 2',
    photo: '1559847844-5315695dadae',
  },
  {
    id: 'private',
    when: 'Any evening · 10–28 guests',
    title: 'The long table',
    body: 'Book the verandah for birthdays and team dinners. Set coastal menus from ₹1,600 a head, or let the chef decide.',
    price: 1600,
    unit: 'per guest, from',
    photo: '1559339352-11d035aa65de',
  },
]

export const faqs = [
  {
    q: 'Do you take walk-ins?',
    a: 'Yes, about half the dining room is kept for walk-ins. Friday and Saturday dinners and Sunday lunch fill up, so we recommend reserving for those.',
  },
  {
    q: 'Is the catch really fresh every day?',
    a: 'Fish arrives from the Mangaluru and Karwar harbours by 6 a.m. on the overnight run. When something sells out, it comes off the board — we do not freeze fish for the next day.',
  },
  {
    q: 'What is there for vegetarians?',
    a: 'Around a third of the menu, cooked in separate vessels: jackfruit sukka, Udupi-style kootu, mushroom pepper fry, and a full vegetarian banana-leaf lunch on Sundays.',
  },
  {
    q: 'Can you make dishes less spicy?',
    a: 'Most curries can be made milder; just tell your server. The chilli count on each dish tells you where it starts. The Malvani masala cannot be tamed, and we will warn you.',
  },
  {
    q: 'Do you add a service charge?',
    a: 'No. Prices include everything except 5% GST. Tips are welcome but never expected, and they go to the whole team.',
  },
  {
    q: 'Is there parking?',
    a: 'Valet parking from 7 p.m. on weekends, and street parking on 5th Cross. Koramangala 6th Block bus stop is a two-minute walk.',
  },
]
