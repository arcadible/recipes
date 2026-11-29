# links-invite

## Invite a friend

Invite a friend, straight into your game, by a link.

---

A recipe for Arcadible: a small, complete project, to read or to start from. Docs: [Invites](https://developer.arcadible.com/build/invites).

---

## What it shows

- `links.share()` from the player's own press, with what the game needs in `data`, here a color.
- `arcadible.context.link` on opening: checks its `data`, and shows who invited them, as text.
- Hides the button off Arcadible, and says so when a link can't be made.

The code is [`.arcadible-public/main.js`](.arcadible-public/main.js): each line that matters has a comment linking its docs.

## Run it

```sh
arc init star-drift -t arcadible/recipes/links-invite
cd star-drift
arc serve
```

- Press **Invite a friend**, copy the link, and open it in a second window with `&player=Alex` added: the same color, and the invite.
