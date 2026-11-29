# pause-audio

## Music that pauses

Music that starts on a tap, and stops on a pause.

---

A recipe for Arcadible: a small, complete project, to read or to start from. Docs: [Pausing](https://developer.arcadible.com/build/pausing).

---

## What it shows

- Makes the `AudioContext` on the player's first tap or key, as browsers require.
- Suspends it on `pause` and resumes it on `resume`, which stops and carries on every sound in it.
- Starts it again on a tap after Safari stopped it itself, such as for a call.
- Makes its tune in code, so there are no files.

The code is [`.arcadible-public/main.js`](.arcadible-public/main.js): each line that matters has a comment linking its docs.

## Run it

```sh
arc init star-drift -t arcadible/recipes/pause-audio
cd star-drift
arc serve
```

- Tap to start the music, then switch to another tab: it stops, and carries on when you come back.
