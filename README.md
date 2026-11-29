<p align="center">
  <a href="https://arcadible.com">
    <img src="https://adn-arcadible.imgix.net/images/i18n/core/www/appicon-512.png?w=256" alt="Arcadible" height="96">
  </a>
</p>

<h1 align="center">Arcadible Recipes</h1>

<p align="center">
  Small, complete examples, one feature each, to read or start from.
</p>

<p align="center">
  <a href="https://developer.arcadible.com">Docs</a> ·
  <a href="https://github.com/arcadible/starters">Starters</a> ·
  <a href="https://arcadible.com">Arcadible</a> ·
  <a href="https://studio.arcadible.com">Studio</a>
</p>

<br>

Each recipe is a project of its own, with its `arcadible.toml`, so `arc serve` runs it as it is. Its code is `.arcadible-public/main.js`, a page or less, whose first lines say anything else it needs, such as a function beside it, and whose lines that matter link their docs page. There's no build step: the SDK is the hosted script, in `index.html`.

| Recipe                               | What it shows                                                    | Docs                                                                                                                             |
| ------------------------------------ | ---------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| [`saves-progress`](saves-progress)   | Keep the player's progress, across every new version             | [Saves](https://developer.arcadible.com/build/saves)                                                                             |
| [`saves-reset`](saves-reset)         | Let the player start over                                        | [Saves](https://developer.arcadible.com/build/saves)                                                                             |
| [`pause-audio`](pause-audio)         | Music that starts on a tap, and stops on a pause                 | [Pausing](https://developer.arcadible.com/build/pausing)                                                                         |
| [`input-keys`](input-keys)           | Keyboard, pointer, and gamepad, with no stuck keys after a pause | [Best Practices](https://developer.arcadible.com/build/best-practices), [Pausing](https://developer.arcadible.com/build/pausing) |
| [`players-picture`](players-picture) | The player's name and picture, and a guest's                     | [Players](https://developer.arcadible.com/build/players)                                                                         |
| [`values-daily`](values-daily)       | A daily challenge you publish, with no new release               | [`arcadible.values`](https://developer.arcadible.com/references/arcadible-sdk/values)                                            |
| [`links-invite`](links-invite)       | Invite a friend, straight into your game, by a link              | [Invites](https://developer.arcadible.com/build/invites)                                                                         |
| [`wires-room`](wires-room)           | Players in one room, seeing each other, no server code           | [Live Play › A real-time room](https://developer.arcadible.com/build/live-play#room)                                             |
| [`wires-match`](wires-match)         | A turn-based match, its moves checked by your function           | [Live Play › A turn-based match](https://developer.arcadible.com/build/live-play#match)                                          |
| [`function-hello`](function-hello)   | Server code Arcadible runs, called from your game                | [Server Code](https://developer.arcadible.com/build/server-code)                                                                 |
| [`server-ticket`](server-ticket)     | Your own server, sure of who's playing                           | [Server Code](https://developer.arcadible.com/build/server-code#own-server)                                                      |

## Start from one

```sh
arc init star-drift -t arcadible/recipes/saves-progress
cd star-drift
arc serve
```

`arc init` copies only the folder, without this repository's history or its `LICENSE`, so the game is yours to license, and gives it an id of its own. A recipe with a `package.json` needs `npm install` first. Each recipe's README says what it shows and how to try it.

## Read one

Each recipe's code, raw, in one fetch, for you or an agent: `https://raw.githubusercontent.com/arcadible/recipes/main/<recipe>/.arcadible-public/main.js`.

## Kept current

`main` only, checked on every push and every week against the latest `arc` ([`check.yml`](.github/workflows/check.yml)): each recipe validates, builds, and packs.
