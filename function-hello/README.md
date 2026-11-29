# function-hello

## Server code on Arcadible

Server code Arcadible runs, called from your game.

---

A recipe for Arcadible: a small, complete project, to read or to start from. Docs: [Server Code](https://developer.arcadible.com/build/server-code).

---

## What it shows

- A function: `[function]` in `arcadible.toml`, and `function/index.ts`, which Arcadible runs beside each build.
- `functions.fetch()`, which sends the game's ticket, so `players.primary(request)` is who sent it, by Arcadible's word.
- `players.read()` for the player's name, which a ticket doesn't carry.
- The function's own answers, and Arcadible's refusals, apart.

The code is [`.arcadible-public/main.js`](.arcadible-public/main.js), and the function [`function/index.ts`](function/index.ts): each line that matters has a comment linking its docs.

## Run it

```sh
arc init star-drift -t arcadible/recipes/function-hello
cd star-drift
npm install
arc serve
```

- Press **Say hello to the server**, as a guest, then at `/?player=Sam`.
