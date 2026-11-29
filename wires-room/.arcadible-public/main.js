// wires-room: players in one room, seeing each other, no server code.
// https://developer.arcadible.com/build/live-play#room
//
// Also: nothing. The SDK is the hosted script, in index.html. The first player
// opens the room, and invites the rest with a link to it.
// https://developer.arcadible.com/build/invites

const canvas = document.getElementById("main");
const ctx = canvas.getContext("2d");
const invite = document.getElementById("invite");
const others = new Map(); // where each other player is, by their id
let mine = { x: 0.5, y: 0.5 }; // in fractions of the screen, so any size agrees
let note = "";
let frameId = 0;
let sending = 0;

await arcadible.init({ splash: true });
const me = arcadible.players.primary;

// Join the room a link names, or open a new one. Arcadible makes a wire's id.
// https://developer.arcadible.com/build/live-play#joining
let wire = null;
try {
  const room = arcadible.context?.link?.data?.room;
  wire =
    typeof room === "string"
      ? await arcadible.wires.join({ id: room })
      : await arcadible.wires.open();
} catch {
  // Off Arcadible, `unsupported`; offline, `unavailable`.
  note = "No room: wires need Arcadible, or arc serve";
}

if (wire) {
  // `from` is who sent it, by Arcadible's word: the one thing a player can't
  // fake. What they sent is whatever their game sent, so check it.
  wire.on("message", ({ data, from, server }) => {
    if (server || from === null || from.id === me?.id) return;
    if (!Number.isFinite(data?.x) || !Number.isFinite(data?.y)) return;
    others.set(from.id, { name: from.name ?? "Guest", x: data.x, y: data.y });
  });
  wire.on("leave", (member) => {
    if (member.id === me?.id)
      others.clear(); // dropped: start over when back
    else others.delete(member.id);
  });
  wire.on("end", () => (note = "The room is closed"));

  // Anyone with the room's id can join: here, everyone the link reaches.
  invite.hidden = false;
  invite.addEventListener("click", () => {
    arcadible.links
      .share({ data: { room: wire.id }, text: "Come into my room" })
      .catch(() => {});
  });
}

// Send where this player is, ten times a second, and only when it moved: each
// message stands alone, so a lost one costs nothing. 20 a second at most.
// https://developer.arcadible.com/build/live-play#sending
function send() {
  let last = "";
  sending = setInterval(() => {
    const now = JSON.stringify(mine);
    if (!wire || now === last) return;
    last = now;
    wire.send(mine).catch(() => {}); // off for a moment: the next will do
  }, 100);
}

canvas.addEventListener("pointermove", (event) => {
  mine = {
    x: event.offsetX / canvas.clientWidth,
    y: event.offsetY / canvas.clientHeight,
  };
});

function draw() {
  const width = canvas.clientWidth;
  const height = canvas.clientHeight;
  ctx.clearRect(0, 0, width, height);
  ctx.font = "14px system-ui, sans-serif";
  ctx.textAlign = "center";
  const dot = (x, y, color, label) => {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x * width, y * height, 12, 0, 2 * Math.PI);
    ctx.fill();
    ctx.fillText(label, x * width, y * height + 32);
  };
  for (const other of others.values())
    dot(other.x, other.y, "orange", other.name);
  dot(mine.x, mine.y, "white", "You");
  ctx.fillText(
    note || `${wire?.members.length ?? 0} here`,
    width / 2,
    height - 24,
  );
  frameId = requestAnimationFrame(draw);
}

// Stop on a pause; the wire stays on, so the room carries on without us.
arcadible.on("pause", () => {
  cancelAnimationFrame(frameId);
  clearInterval(sending);
});
arcadible.on("resume", () => {
  draw();
  send();
});

function fit() {
  const ratio = Math.min(devicePixelRatio, 2);
  canvas.width = Math.round(canvas.clientWidth * ratio);
  canvas.height = Math.round(canvas.clientHeight * ratio);
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
}
fit();
new ResizeObserver(fit).observe(canvas);
canvas.addEventListener("contextmenu", (event) => event.preventDefault());
canvas.addEventListener("touchstart", (event) => event.preventDefault(), {
  passive: false,
});

await arcadible.splash.hide();
draw();
send();
