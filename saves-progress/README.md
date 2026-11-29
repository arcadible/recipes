# saves-progress

## Progress across versions

Keep the player's progress, across every new version.

---

A recipe for Arcadible: a small, complete project, to read or to start from. Docs: [Saves](https://developer.arcadible.com/build/saves).

---

## What it shows

- Reads the save once, after `init()`, and keeps the state in the game.
- Tells a missing save (`null`) from saves that can't be reached, and never starts over and saves over the player's progress.
- Never writes over a save a newer version made (`saves.info`), and reads an older version's, filling in what it didn't keep.
- Saves at a checkpoint, and on every pause.
- Says so when `saves.where` is `"memory"`, and the browser won't keep the progress.

The code is [`.arcadible-public/main.js`](.arcadible-public/main.js): each line that matters has a comment linking its docs.

## Run it

```sh
arc init star-drift -t arcadible/recipes/saves-progress
cd star-drift
arc serve
```

- Press **Finish the level** a few times, and reload: the level is kept.
- Change `version` in `arcadible.toml` and reload: the next version reads the same save.
