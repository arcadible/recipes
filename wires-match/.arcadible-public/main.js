// wires-match: a turn-based match, its moves checked by your function.
// https://developer.arcadible.com/build/live-play#match
//
// Also: `[function]` in arcadible.toml, function/index.ts beside it, and the
// Function SDK it imports, in package.json: run `npm install` first. The
// second player comes by an invite's link.
// https://developer.arcadible.com/build/invites#match

const status = document.getElementById("status");
const invite = document.getElementById("invite");
const cells = [...document.querySelectorAll("#board button")];
let match = null;
let seat = null;
let board = null;
let revision = 0;

await arcadible.init({ splash: true });
const me = arcadible.players.primary;

// Ask the function; its refusals are its own answers, with a code.
async function ask(path, body = {}) {
  const res = await arcadible.functions.fetch(path, {
    method: "POST",
    body: JSON.stringify(body),
  });
  const answer = await res.json();
  if (!res.ok)
    throw Object.assign(new Error(answer.code), { code: answer.code });
  return answer;
}

function show() {
  cells.forEach(
    (cell, i) => (cell.textContent = ["X", "O"][board?.cells[i]] ?? ""),
  );
  if (!board) return;
  if (board.winner === "draw") status.textContent = "A draw";
  else if (board.winner !== null)
    status.textContent = board.winner === seat ? "You won" : "You lost";
  else if (board.waiting) status.textContent = "Waiting for a friend";
  else status.textContent = board.turn === seat ? "Your turn" : "Their turn";
  invite.hidden = !board.waiting;
}

// Draw a board once: an answer and an announcement carry its revision.
function take(next, at) {
  if (at <= revision) return;
  revision = at;
  board = next;
  show();
}

// Read the board, which a wire doesn't keep: on entering, and after a drop.
async function refresh() {
  const [value] = await arcadible.values.read([
    { scope: "game", key: `board/${match}` },
  ]);
  if (value) take(value.value, value.revision);
}

// Join the wire the function named, read the board, then listen.
async function enter(id) {
  const wire = await arcadible.wires.join({ id });
  wire.on("message", ({ data, server }) => {
    if (!server) return; // only the server's word moves a piece
    if (data.board) take(data.board, data.revision);
  });
  wire.on("join", (member) => {
    if (member.id === me?.id) refresh().catch(() => {}); // back after a drop
  });
  await refresh();
}

try {
  // An invite's link names the match; without one, make a new match.
  const asked = arcadible.context?.link?.data?.match;
  const seated =
    typeof asked === "string"
      ? await ask("/join", { match: asked })
      : await ask("/create");
  ({ match, seat } = seated);
  await enter(seated.wire);
} catch (err) {
  // full, no_match, or Arcadible's own refusal, such as off Arcadible.
  status.textContent = `No match (${err?.code ?? err?.message})`;
}

invite.addEventListener("click", () => {
  arcadible.links
    .share({ data: { match }, text: "Play me at noughts and crosses" })
    .catch(() => {});
});

cells.forEach((cell, i) =>
  cell.addEventListener("click", async () => {
    try {
      const moved = await ask("/move", { match, move: i });
      take(moved.board, moved.revision);
    } catch (err) {
      status.textContent = `Not that one (${err?.code})`;
    }
  }),
);

// An announcement can be refused, or lost, so while it waits for the other
// player, the game reads the board now and then.
setInterval(() => {
  if (!board || board.winner !== null) return;
  if (board.waiting || board.turn !== seat) refresh().catch(() => {});
}, 30_000);

await arcadible.splash.hide();
