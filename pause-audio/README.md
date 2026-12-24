# pause-audio

## Music that pauses

Music that starts on a tap, and stops on a pause.

---

A recipe for Arcadible: a small, complete project, to read or to start from. Docs: [Pausing](https://developer.arcadible.com/build/pausing).

---

## What it shows

- Starts its music on the player's first tap, click, or key, as browsers require, and at once in the Arcadible app.
- Listens for `pointerup`, not `pointerdown`, since a finger counts as it lifts, not as it presses.
- Suspends the `AudioContext` on `pause` and resumes it on `resume`, which stops and carries on every sound in it.
- Keeps listening, since a finger held down or dragged may not count, and Safari can stop the audio itself, such as for a call.
- Makes its tune in code, so there are no files.

The code is [`.arcadible-public/main.js`](.arcadible-public/main.js): each line that matters has a comment linking its docs.

## Run it

```sh
arc init star-drift -t arcadible/recipes/pause-audio
cd star-drift
arc serve
```

- Tap to start the music, then switch to another tab: it stops, and carries on when you come back.
