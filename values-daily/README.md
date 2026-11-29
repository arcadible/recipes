# values-daily

## A daily challenge

A daily challenge you publish, with no new release.

---

A recipe for Arcadible: a small, complete project, to read or to start from. Docs: [arcadible.values](https://developer.arcadible.com/references/arcadible-sdk/values).

---

## What it shows

- Reads today's challenge, `daily/<YYYY-MM-DD>`, from the values you publish (`"developer"`), which every player reads and none writes.
- With none for today, lists the keys (never their values) and reads the last one before it.
- Plays on without it off Arcadible, or offline.

The code is [`.arcadible-public/main.js`](.arcadible-public/main.js): each line that matters has a comment linking its docs.

## Run it

```sh
arc init star-drift -t arcadible/recipes/values-daily
cd star-drift
arc serve
```

- Under `arc serve`, your values are the files in `.arcadible-data/values/`: add `daily/<today>.json`, and reload.
- On Arcadible, publish them with `arc value set --staging`, or `--production`: with no key, it sends the whole folder. A new challenge reaches players with no new release ([`arc value`](https://developer.arcadible.com/references/arcadible-cli/arc-value)).
