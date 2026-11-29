# saves-reset

## Start over

Let the player start over.

---

A recipe for Arcadible: a small, complete project, to read or to start from. Docs: [Saves](https://developer.arcadible.com/build/saves).

---

## What it shows

- Asks twice, in the game: the browser's `confirm()` is blocked on Arcadible.
- Lists every save, a page at a time, and removes each, so nothing of the old game is read back.

The code is [`.arcadible-public/main.js`](.arcadible-public/main.js): each line that matters has a comment linking its docs.

## Run it

```sh
arc init star-drift -t arcadible/recipes/saves-reset
cd star-drift
arc serve
```

- Collect a few coins, reload, and they're kept.
- Press **Start over** twice, and reload: back to none.
