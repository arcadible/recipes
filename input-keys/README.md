# input-keys

## No stuck keys

Keyboard, pointer, and gamepad, with no stuck keys after a pause.

---

A recipe for Arcadible: a small, complete project, to read or to start from. Docs: [Best Practices](https://developer.arcadible.com/build/best-practices), [Pausing](https://developer.arcadible.com/build/pausing#pause).

---

## What it shows

- Keys by `event.code`, so WASD is WASD on any keyboard layout.
- A held pointer, a mouse, a pen, or a finger, captured so its release is never missed.
- A gamepad's left stick, read each frame, past a little drift at rest.
- On `pause`, forgets every key and pointer held: their release goes to Arcadible's menu, or nowhere.
- Keeps the browser's own gestures off the canvas: no menu on a right-click, and no magnifier on a held second tap.

The code is [`.arcadible-public/main.js`](.arcadible-public/main.js): each line that matters has a comment linking its docs.

## Run it

```sh
arc init star-drift -t arcadible/recipes/input-keys
cd star-drift
arc serve
```

- Hold an arrow key, and switch tabs while it's held: when you come back, the square stays still.
