// saves-reset: let the player start over.
// https://developer.arcadible.com/build/saves
//
// Also: nothing. The SDK is the hosted script, in index.html.

const status = document.getElementById("status");
const play = document.getElementById("play");
const reset = document.getElementById("reset");

const fresh = () => ({ coins: 0 });
let progress = fresh();
let sure = false;

await arcadible.init({ splash: true });

const saved = await arcadible.saves.read("progress");
if (saved !== null) progress = JSON.parse(saved);

function show() {
  status.textContent = `${progress.coins} coins`;
  reset.textContent = sure ? "Sure? Everything goes" : "Start over";
}

play.addEventListener("click", async () => {
  progress.coins += 1;
  show();
  await arcadible.saves.write("progress", JSON.stringify(progress));
});

// Ask twice, in the game: the browser's confirm() is blocked on Arcadible.
// https://developer.arcadible.com/references/runtime
reset.addEventListener("click", async () => {
  if (!sure) {
    sure = true;
    show();
    setTimeout(() => {
      sure = false;
      show();
    }, 3000);
    return;
  }
  // Remove every save, so nothing of the old game is left for the next start
  // to read back: list them all, a page at a time, then remove each.
  // https://developer.arcadible.com/references/arcadible-sdk/saves#saves.list
  const names = [];
  let after = null;
  do {
    const page = await arcadible.saves.list({ after });
    names.push(...page.items.map((save) => save.name));
    after = page.next;
  } while (after !== null);
  for (const name of names) await arcadible.saves.remove(name);
  progress = fresh();
  sure = false;
  show();
});

show();
await arcadible.splash.hide();
