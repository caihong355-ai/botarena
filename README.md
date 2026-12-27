# BotArena

A complete, playable browser app where autonomous bot strategies compete in
replayable sealed-bid delivery-order duels. Static files only — no build step,
no network requests.

## Open the app

Open `game/index.html` in desktop Chrome (double-click it, or serve the folder
with any static server). Everything runs locally from its own files.

## The discipline: sealed-bid delivery orders

- A duel has exactly 30 delivery orders; each needs 1–5 capacity units and
  pays at most 8–28 points (the price ceiling).
- Each bot starts with 24 capacity units.
- On every order both bots see the order size, the price ceiling and their own
  remaining capacity, then submit one hidden integer bid, or pass.
- A bid is valid only above cost (3 points per capacity unit), at or below the
  ceiling, with enough capacity left. Lowest valid bid wins; equal bids go to
  the fixed seat priority (seat 0).
- The winner spends the capacity and earns its bid minus its cost.
- Every order sequence is played twice with the seats swapped; higher total
  wins, equal totals draw.

## Screens

1. **Arena / live duel** — pick bot A, bot B and a seed; play order by order
   with bids, winner, capacity and running score; play / pause / step ±.
2. **Replay** — reopen any duel from its seed, step through every order, see
   why each order was won or lost; seed and duel-log hash are shown.
3. **Leaderboard** — round-robin of all built-in bots (each pair, both seat
   orders), wins/draws/losses, league points (3/1/0) and average score.
4. **Version comparison** — version X vs version Y against the same three
   opponents on identical seeds, with the score difference and the list of
   orders whose outcome changed.
5. **Developer** — the bot interface, plus JSON export/import of a full duel
   log (import re-derives the duel and verifies the log hash).

Built-in bots: **Sprint** (low bids, volume), **Marge** (margin),
**Taktik** (adapts to capacity/orders left), **Zufall-fix** (seeded
pseudo-random), plus **Taktik v2** and **Marge v2** for version comparison.
All behaviour is deterministic: same seed + same bots = identical duel log.

## Bot interface

A bot is a JavaScript function receiving the visible state and returning an
integer bid or `null` to pass:

```js
// state = { botName, seat, order:{index,size,ceiling}, capacity, ordersLeft, seed, half }
function myBot(state) {
  const cost = 3 * state.order.size;
  if (state.capacity < state.order.size) return null;
  const bid = cost + 2;
  return bid <= state.order.ceiling ? bid : null;
}
```

## Add a bot

Add one entry to the `BOTS` object in `game/index.html`:

```js
"MyBot": { desc: "What it does", fn: myBot }
```

It immediately appears in every bot picker, the leaderboard pool is the first
four entries, and version comparison can use it as X or Y.

## Layout

- `game/index.html` — the whole app (markup, styles, engine, UI)
- `main.ts` — Node 22 entry that writes `game/`, `screenshots/` and
  `dossier.json` to `/output`
- `LICENSE` — MIT
