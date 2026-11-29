# wires-room

## A room, no server code

Players in one room, seeing each other, no server code.

---

A recipe for Arcadible: a small, complete project, to read or to start from. Docs: [Live Play › A real-time room](https://developer.arcadible.com/build/live-play#room).

---

## What it shows

- The first player opens a wire, and invites the rest with a link to it; the rest join it.
- Sends where the player is ten times a second, only when it moved.
- Believes only `from`, keys each player by `from.id`, and checks what they sent.
- Forgets the others when this player drops, and stops sending on a pause, while the wire stays on.

The code is [`.arcadible-public/main.js`](.arcadible-public/main.js): each line that matters has a comment linking its docs.

## Run it

```sh
arc init star-drift -t arcadible/recipes/wires-room
cd star-drift
arc serve
```

- Press **Invite a friend**, copy the link, and open it in a second window with `&player=Alex` added. Move the pointer in each.
