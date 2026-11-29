// The game's function: server code Arcadible runs beside each build, which the
// game calls with arcadible.functions.fetch.
// https://developer.arcadible.com/build/server-code

import { players } from "@arcadible/function-sdk";

export default {
  async fetch(request: Request): Promise<Response> {
    if (new URL(request.url).pathname !== "/hello") {
      return Response.json({ code: "not_found" }, { status: 404 });
    }
    // Who sent it, by Arcadible's word: checked before this code runs.
    // https://developer.arcadible.com/references/arcadible-function-sdk/players
    const me = players.primary(request);
    if (me === null)
      return Response.json({ greeting: "Hello, whoever you are!" });
    // A ticket carries no name: read it. A guest has none.
    const [player] = await players.read([me]);
    const name = player?.name ?? (me.guest ? "guest" : "player");
    return Response.json({ greeting: `Hello, ${name}!` });
  },
};
