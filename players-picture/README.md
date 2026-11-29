# players-picture

## A name and a picture

The player's name and picture, and a guest's.

---

A recipe for Arcadible: a small, complete project, to read or to start from. Docs: [Players](https://developer.arcadible.com/build/players).

---

## What it shows

- `players.primary`: someone logged in, a guest, or `null` off Arcadible.
- Shows the name as text, cut off with an ellipsis, with words of its own for a guest and a player with no name.
- Draws the picture from `players.pictures()`, Arcadible's stand-in for a guest, as an `<img>` from its blob.

The code is [`.arcadible-public/main.js`](.arcadible-public/main.js): each line that matters has a comment linking its docs.

## Run it

```sh
arc init star-drift -t arcadible/recipes/players-picture
cd star-drift
arc serve
```

- `arc serve` runs it for a guest. Open `/?player=Sam` for a local player named Sam.
