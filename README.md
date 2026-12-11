# KADAL Coastal Kitchen — design sample

*The west coast, cooked by the tide.*

A single-page website for a west-coast seafood restaurant, built as a portfolio sample.

> **Demonstration project.** KADAL Coastal Kitchen is a fictional restaurant. The menu, prices, chef, reviews,
> ratings, statistics and contact details are sample content, not real business claims.

## Run it

Requires Node.js 18 or newer.

```bash
npm install
npm run dev        # http://localhost:5191
npm run build      # production build in dist/
npm run preview    # serve the production build
```

## Design direction

Deliberately unlike the other samples in this folder (ESTARA editorial luxury, MAYURA warm retail, AXIS dark
athletic, ALBA calm clinical):

- **Sunlit coastal poster.** Sand and paper backgrounds, deep sea-ink sections, chilli red for action and turmeric
  for highlights. A chalkboard for the daily catch.
- **Type:** Bricolage Grotesque (chunky, characterful display), Figtree for text, and Caveat as a handwritten
  "kitchen chalk" voice for notes and the catch board.
- **Shapes:** wave dividers between sections, an arched hero photo, a turning circular stamp, ticket-style panels
  with punched notches, dashed menu rules and dotted price leaders.

## What to show a client

1. **Hero with live kitchen status**: lunch / dinner / closed computed from service hours, plus today's catch
   (stock changes daily, one fish can be sold out), counting stats, parallax photo collage.
2. **Menu**: category tabs (arrow keys work), vegetarian toggle, spice filter, veg / non-veg marks, chilli meters,
   animated filtering and an empty state.
3. **Feast planner** (the stand-out interaction): add dishes or quantities, set the party size, and a course-balance
   meter tells you what's missing ("For 6, add 2 more mains"). Totals with 5% GST and cost per guest; share the list on
   WhatsApp or send it with a reservation as a pre-order.
4. **Catch board**: chalkboard of today's fish with price per 100 g and stock; choose weight with a slider and a
   preparation (ones the kitchen won't do for that fish are disabled), see servings, cooking time and price.
5. **The coast**: an illustrated map of the west coast; pick a region (click or arrow keys) to see its story,
   signature dish and key ingredient. Chef quote and kitchen collage.
6. **Reviews**: auto-playing quote carousel that pauses on hover or focus.
7. **Tables & events**: seating types and event cards that open the booking with the party size and note pre-filled.
8. **FAQ, opening hours** with today highlighted and live status, WhatsApp and directions.
9. **Reservation drawer**: party size, 14-day date strip (Mondays closed), lunch/dinner slots with full and
   "last table" states, seating that respects group size, validated details (Indian mobile), optional pre-order,
   confirmation ticket with a booking code and **Add to calendar (.ics)**.
10. **Sticky Call / Feast / Reserve bar on phones** and toast confirmations.

Keyboard access, focus trapping in dialogs, reduced-motion support and screen-reader labels are built in.

## Editing content

| To change…                                        | Edit                              |
| ------------------------------------------------- | --------------------------------- |
| Dishes, prices, categories, spice levels          | `src/data/menu.js`                |
| Fish, per-100 g prices, preparations              | `src/data/catch.js`               |
| Daily stock / sold-out logic                      | `src/lib/catch.js`                |
| Hours, seating, coast stories, events, reviews, FAQs, contact | `src/data/site.js`    |
| Table availability rules                          | `src/lib/hours.js`                |
| Feast planner rules (portions per guest, GST)     | `src/lib/useFeast.js`             |
| Colours, fonts, radii                             | `src/styles/global.css` → `:root` |
| Page title and meta description                   | `index.html`                      |

The reservation is a **front-end simulation**: nothing is sent or stored. Replace the `setTimeout` in
`src/components/ReservationDrawer.jsx` with a call to the restaurant's booking system.

## Before using this for a real client

- Replace the photography (Unsplash placeholders under the [Unsplash License](https://unsplash.com/license)).
- Replace the placeholder phone, WhatsApp number, email, address and social links.
- Fonts load from Google Fonts; self-host them if required.
