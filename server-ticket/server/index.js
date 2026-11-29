// The game's own server: it checks the ticket each request carries with the
// Server SDK, so it's sure which game, build, and player sent it.
// https://developer.arcadible.com/build/server-code#own-server
//
// Beside `arc serve`, with the address it prints under For your server:
//
//   ARCADIBLE_SERVE=http://localhost:4100 npm run server
//
// On Arcadible, run it at an https address, set SERVER to it here and in
// main.js, and list it in arcadible.toml: [client] server_origins.

import { readFileSync } from "node:fs";
import http from "node:http";

import { tickets } from "@arcadible/server-sdk";

const SERVER = "http://localhost:8787";
// The game's id, from its arcadible.toml: a ticket for another game fails.
const GAME = readFileSync(
  new URL("../arcadible.toml", import.meta.url),
  "utf8",
).match(/^id = "(.+)"$/m)?.[1];
if (!GAME) throw new Error("No id in arcadible.toml: run `arc init` first.");
// What the server keeps of each player, by their id: here, a count of visits.
const visits = new Map();

// Every build has its own origin, and an origin was never proof: the ticket is.
const CORS = {
  "access-control-allow-origin": "*",
  "access-control-allow-headers": "authorization",
};

http
  .createServer(async (req, res) => {
    if (req.method === "OPTIONS") return res.writeHead(204, CORS).end();
    const bearer = req.headers.authorization?.replace(/^Bearer /, "") ?? "";
    let ticket;
    try {
      // https://developer.arcadible.com/references/arcadible-server-sdk/tickets#tickets.check
      ticket = await tickets.check(bearer, {
        server: SERVER,
        game: GAME,
        channel: ["production", "staging"],
      });
    } catch (err) {
      // invalid or expired: refuse, and the game gets another. unavailable:
      // Arcadible's keys couldn't be read, so try again.
      return res.writeHead(err.retry === "yes" ? 503 : 401, CORS).end(err.code);
    }
    // A guest's id proves the same device, and nothing more; null is no one.
    const player = ticket.player;
    const count = player ? (visits.get(player.id) ?? 0) + 1 : 0;
    if (player) visits.set(player.id, count);
    res.writeHead(200, { ...CORS, "content-type": "application/json" });
    res.end(
      JSON.stringify({ player, visits: count, version: ticket.build.version }),
    );
  })
  .listen(new URL(SERVER).port, () =>
    console.log(`Checking tickets at ${SERVER}`),
  );
