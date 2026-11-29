// server-ticket: your own server, sure of who's playing.
// https://developer.arcadible.com/build/server-code#own-server
//
// Also: your server, server/index.js beside it, with the Server SDK in
// package.json: `npm install`, then run it beside `arc serve` with
// `ARCADIBLE_SERVE=http://localhost:4100 npm run server`. On Arcadible, list
// its https address in arcadible.toml: [client] server_origins.

// Your server's address. A server on your own machine needs no listing under
// `arc serve`.
const SERVER = "http://localhost:8787";

const status = document.getElementById("status");
const visit = document.getElementById("visit");

await arcadible.init({ splash: true });

visit.addEventListener("click", async () => {
  try {
    // A ticket for your server: proof, signed by Arcadible, of the game, the
    // build, and the player. The same one while it's good, so ask each time.
    // https://developer.arcadible.com/references/arcadible-sdk/tickets
    const ticket = await arcadible.tickets.get(SERVER);
    // In a header, never in a URL, where it would be logged.
    const res = await fetch(`${SERVER}/visit`, {
      headers: { Authorization: `Bearer ${ticket}` },
    });
    if (!res.ok) throw new Error(`Your server answered ${res.status}`);
    const { player, visits } = await res.json();
    const who =
      player === null ? "no one" : player.guest ? "a guest" : "a player";
    status.textContent = `Your server knows you: ${who}, visit ${visits}`;
  } catch (err) {
    // Off Arcadible, `unsupported`; offline, `unavailable`; or the server's
    // down: say so, and play on.
    status.textContent = `No answer (${err?.code ?? err?.message})`;
  }
});

await arcadible.splash.hide();
