# server-ticket

## Your own server

Your own server, sure of who's playing.

---

A recipe for Arcadible: a small, complete project, to read or to start from. Docs: [Server Code › A server of your own](https://developer.arcadible.com/build/server-code#own-server).

---

## What it shows

- The game gets a ticket with `tickets.get()`, and sends it in a header.
- The server, `server/index.js`, checks it with the Server SDK's `tickets.check()`, for its address, the game's id, and its channels, then knows the player, `{ id, guest }`, and the build.
- It refuses what isn't a good ticket, and the game gets another.

The code is [`.arcadible-public/main.js`](.arcadible-public/main.js), and the server [`server/index.js`](server/index.js): each line that matters has a comment linking its docs.

## Run it

```sh
arc init star-drift -t arcadible/recipes/server-ticket
cd star-drift
npm install
arc serve
```

Then, in another terminal, the server, pointed at `arc serve` for its tickets:

```sh
ARCADIBLE_SERVE=http://localhost:4100 npm run server
```

Press **Visit your server**, as a guest, then at `/?player=Sam`. `arc init` gives the game its id, which the server reads from `arcadible.toml`.

On Arcadible, run the server at an `https` address, put it in `SERVER` in `main.js` and `server/index.js`, and list it in `arcadible.toml`:

```toml
[client]
server_origins = ["https://api.example.com"]
```
