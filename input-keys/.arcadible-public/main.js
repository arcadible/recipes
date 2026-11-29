// input-keys: keyboard, pointer, and gamepad, with no stuck keys after a pause.
// https://developer.arcadible.com/build/best-practices
// https://developer.arcadible.com/build/pausing#pause
//
// Also: nothing. The SDK is the hosted script, in index.html.

const canvas = document.getElementById("main");
const ctx = canvas.getContext("2d");
const ship = { x: 0, y: 0, speed: 300 }; // CSS pixels, and a second
const held = new Set(); // the keys held down, by event.code
let pointer = null; // where a held pointer is, or null
let frameId = 0;
let last = 0;

await arcadible.init({ splash: true });

// Keys by their place on the keyboard, so WASD is WASD on any layout.
addEventListener("keydown", (event) => held.add(event.code));
addEventListener("keyup", (event) => held.delete(event.code));

// A mouse, a pen, or a finger: hold it down, and the ship follows it.
canvas.addEventListener("pointerdown", (event) => {
  canvas.setPointerCapture(event.pointerId);
  pointer = { x: event.offsetX, y: event.offsetY };
});
canvas.addEventListener("pointermove", (event) => {
  if (pointer) pointer = { x: event.offsetX, y: event.offsetY };
});
canvas.addEventListener("pointerup", () => (pointer = null));
canvas.addEventListener("pointercancel", () => (pointer = null));

// Which way to go, from -1 to 1 on each axis, from whatever's held.
function direction() {
  let x = 0;
  let y = 0;
  if (held.has("ArrowLeft") || held.has("KeyA")) x -= 1;
  if (held.has("ArrowRight") || held.has("KeyD")) x += 1;
  if (held.has("ArrowUp") || held.has("KeyW")) y -= 1;
  if (held.has("ArrowDown") || held.has("KeyS")) y += 1;
  // A gamepad's left stick, past a little drift at rest.
  for (const pad of navigator.getGamepads()) {
    if (!pad) continue;
    const [sx, sy] = pad.axes;
    if (Math.hypot(sx, sy) > 0.2) [x, y] = [sx, sy];
  }
  if (pointer) {
    const dx = pointer.x - ship.x;
    const dy = pointer.y - ship.y;
    const far = Math.hypot(dx, dy);
    if (far > 4) [x, y] = [dx / far, dy / far];
  }
  const length = Math.hypot(x, y);
  return length > 1 ? [x / length, y / length] : [x, y];
}

function frame(time) {
  const dt = Math.min((time - last) / 1000, 0.1);
  last = time;
  const [x, y] = direction();
  ship.x = Math.max(
    0,
    Math.min(canvas.clientWidth, ship.x + x * ship.speed * dt),
  );
  ship.y = Math.max(
    0,
    Math.min(canvas.clientHeight, ship.y + y * ship.speed * dt),
  );
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "white";
  ctx.fillRect(ship.x - 16, ship.y - 16, 32, 32);
  ctx.font = "16px system-ui, sans-serif";
  ctx.fillText("Arrows, WASD, a gamepad, or hold a finger down", 16, 32);
  frameId = requestAnimationFrame(frame);
}

function start() {
  last = performance.now();
  frameId = requestAnimationFrame(frame);
}

// On a pause, let go of everything held: the key's release goes to Arcadible's
// menu, or nowhere, so a key still held on resume would move the ship alone.
arcadible.on("pause", () => {
  cancelAnimationFrame(frameId);
  held.clear();
  pointer = null;
});
arcadible.on("resume", start);

// The canvas at the screen's pixels, drawn in CSS pixels, as pointers are.
function fit() {
  const ratio = Math.min(devicePixelRatio, 2);
  canvas.width = Math.round(canvas.clientWidth * ratio);
  canvas.height = Math.round(canvas.clientHeight * ratio);
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
}
fit();
new ResizeObserver(fit).observe(canvas);
ship.x = canvas.clientWidth / 2;
ship.y = canvas.clientHeight / 2;

// No menu on a right-click, and no magnifier on a held second tap in Safari.
// https://developer.arcadible.com/build/best-practices#feel-like-a-game-not-a-page
canvas.addEventListener("contextmenu", (event) => event.preventDefault());
canvas.addEventListener("touchstart", (event) => event.preventDefault(), {
  passive: false,
});

await arcadible.splash.hide();
start();
