// saves-progress: keep the player's progress, across every new version.
// https://developer.arcadible.com/build/saves
//
// Also: nothing. The SDK is the hosted script, in index.html.

const status = document.getElementById("status");
const next = document.getElementById("next");

// The progress, as this version keeps it. Version 0.1 kept only `level`.
let progress = { level: 1, stars: 0 };
// A save this version mustn't write over: one it couldn't read, or a newer
// version's.
let keep = false;

await arcadible.init({ splash: true });

// Read the saves once, as the game starts, and keep the state in the game.
// https://developer.arcadible.com/build/saves#save-and-load
try {
  const saved = await arcadible.saves.read("progress");
  if (saved !== null) {
    // Every version shares the saves: read what older ones wrote, and never
    // write over a newer one's.
    // https://developer.arcadible.com/build/saves#versions
    const info = await arcadible.saves.info("progress");
    keep = newer(info?.version, arcadible.build?.version);
    progress = { stars: 0, ...JSON.parse(saved) };
  }
} catch {
  // Not "no save": the saves can't be reached. Don't start over, and don't
  // save over the player's progress.
  keep = true;
}

async function save() {
  if (keep) return;
  await arcadible.saves.write("progress", JSON.stringify(progress));
}

function show() {
  status.textContent = `Level ${progress.level}, ${progress.stars} stars`;
  if (keep) status.textContent += " (not saving: reload, or update the game)";
  // https://developer.arcadible.com/build/saves#where-saves-are
  if (arcadible.saves.where === "memory") {
    status.textContent +=
      " (this browser won't keep it after you close the game)";
  }
}

// A checkpoint: save now, not when the player leaves.
next.addEventListener("click", async () => {
  progress.level += 1;
  progress.stars += 3;
  show();
  await save();
});

// And on every pause, which Arcadible waits on before it closes the game.
// https://developer.arcadible.com/build/pausing
arcadible.on("pause", save);

// Whether version a is newer than b, by its major, minor, and patch.
function newer(a, b) {
  if (!a || !b) return false;
  const [x, y] = [a, b].map((v) => v.split(/[.+-]/).slice(0, 3).map(Number));
  const i = x.findIndex((part, j) => part !== y[j]);
  return i !== -1 && x[i] > y[i];
}

show();
await arcadible.splash.hide();
