# wires-match

## A match a function checks

A turn-based match, its moves checked by your function.

---

A recipe for Arcadible: a small, complete project, to read or to start from. Docs: [Live Play › A turn-based match](https://developer.arcadible.com/build/live-play#match), [Invites](https://developer.arcadible.com/build/invites#match).

---

## What it shows

- Noughts and crosses: the function makes the match, seats two players, checks each move against the rules, keeps the board in values, and announces it on the match's wire.
- The seats and the wire's id in `"server"` values, which only the function reads; the board in `"game"` values, which every player reads and none writes.
- The game reads the board, then listens, acts only on the server's messages, and reads again after a drop, and now and then while it waits.
- A move that's stored stands, even when it can't be announced: the function logs that, and answers as usual.
- The second player comes by an invite's link, which carries the match's id and nothing more.

The code is [`.arcadible-public/main.js`](.arcadible-public/main.js), and the function [`function/index.ts`](function/index.ts): each line that matters has a comment linking its docs.

## Run it

```sh
arc init star-drift -t arcadible/recipes/wires-match
cd star-drift
npm install
arc serve
```

- Press **Invite a friend**, copy the link, and open it in a second window with `&player=Alex` added. Take turns.
