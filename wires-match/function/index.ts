// The game's function: it makes each match, seats its two players, checks
// every move against the rules, keeps the board, and announces it on the
// match's wire. No player can make a move the rules don't allow.
// https://developer.arcadible.com/build/live-play#match

import {
  players,
  values,
  wires,
  isArcadibleError,
} from "@arcadible/function-sdk";

type Seat = 0 | 1;
type Board = {
  cells: (Seat | null)[];
  turn: Seat;
  winner: Seat | "draw" | null;
  waiting: boolean;
};
type Match = { seats: string[]; wire: string };

// prettier-ignore
const LINES = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];

// The rules: the board once `seat` plays `cell`, or null for a move that
// isn't allowed.
function play(board: Board, seat: Seat, cell: unknown): Board | null {
  if (board.waiting || board.winner !== null || board.turn !== seat)
    return null;
  if (typeof cell !== "number" || board.cells[cell] !== null) return null;
  const cells = board.cells.with(cell, seat);
  const won = LINES.some((line) => line.every((i) => cells[i] === seat));
  const winner = won ? seat : cells.includes(null) ? null : "draw";
  return { ...board, cells, turn: seat === 0 ? 1 : 0, winner };
}

const answer = (body: object, status = 200) => Response.json(body, { status });

export default {
  async fetch(request: Request): Promise<Response> {
    // A guest has an id too: enough to hold a seat.
    const me = players.primary(request);
    if (me === null) return answer({ code: "no_player" }, 403);
    const path = new URL(request.url).pathname;
    const body = await request.json().catch(() => ({}));

    if (path === "/create") {
      const match = crypto.randomUUID();
      const wire = await wires.open();
      const board: Board = {
        cells: Array(9).fill(null),
        turn: 0,
        winner: null,
        waiting: true,
      };
      await values.write([
        // The seats and the wire's id: only the function reads "server" values.
        {
          scope: "server",
          key: `match/${match}`,
          value: { seats: [me.id], wire: wire.id },
          revision: 0,
        },
        // The board: every player may read "game" values, and none write them.
        { scope: "game", key: `board/${match}`, value: board, revision: 0 },
      ]);
      return answer({ match, wire: wire.id, seat: 0 });
    }

    // Check what a player sent before using it.
    if (typeof body.match !== "string" || !/^[0-9a-f-]{36}$/.test(body.match)) {
      return answer({ code: "invalid" }, 400);
    }
    const key = `match/${body.match}`;
    const [record, board] = await values.read([
      { scope: "server", key },
      { scope: "game", key: `board/${body.match}` },
    ]);
    if (!record || !board) return answer({ code: "no_match" }, 404);
    const { seats, wire } = record.value as Match;
    let next: Board | null = null;
    let seat = seats.indexOf(me.id);
    // The seats, when this request takes one: written with the board.
    let seated: Match | null = null;

    if (path === "/join") {
      // Back again, such as after a reload: the same seat.
      if (seat !== -1) return answer({ match: body.match, wire, seat });
      if (seats.length >= 2) return answer({ code: "full" }, 409);
      seat = seats.length;
      seated = { seats: [...seats, me.id], wire };
      next = { ...(board.value as Board), waiting: false };
    } else if (path === "/move") {
      // Who's asking, then the move.
      if (seat === -1) return answer({ code: "not_seated" }, 403);
      next = play(board.value as Board, seat as Seat, body.move);
      if (next === null) return answer({ code: "not_allowed" }, 409);
    } else {
      return answer({ code: "not_found" }, 404);
    }

    // Store the board, with the revision read, then announce it: only the
    // server's word moves a piece, and every game on the wire trusts it.
    // A seat is written in the same call, so the seats and the board agree:
    // every item is written, or none.
    let written;
    try {
      [written] = await values.write([
        {
          scope: "game",
          key: `board/${body.match}`,
          value: next,
          revision: board.revision,
        },
        // The revision makes the seat one player's: a second write loses.
        ...(seated
          ? [
              {
                scope: "server" as const,
                key,
                value: seated,
                revision: record.revision,
              },
            ]
          : []),
      ]);
    } catch (err) {
      if (isArcadibleError(err, "conflict"))
        return answer({ code: seated ? "full" : "try_again" }, 409);
      throw err;
    }
    // It's stored, so it stands even when it can't be announced, such as once
    // the wires' messages are spent: log that, and answer as for any other.
    const { revision } = written;
    await wires
      .send({ id: wire }, { board: next, revision })
      .catch((err) => console.error(err));
    return answer({ match: body.match, wire, seat, board: next, revision });
  },
};
