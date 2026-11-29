// function-hello: server code Arcadible runs, called from your game.
// https://developer.arcadible.com/build/server-code
//
// Also: `[function]` in arcadible.toml, function/index.ts beside it, and the
// Function SDK it imports, in package.json: run `npm install` first.

const status = document.getElementById("status");
const hello = document.getElementById("hello");

await arcadible.init({ splash: true });

// The game's ticket goes with each request, so the function knows who's
// asking. Its answers are its own, whatever their status.
// https://developer.arcadible.com/references/arcadible-sdk/functions#functions.fetch
hello.addEventListener("click", async () => {
  try {
    const res = await arcadible.functions.fetch("/hello");
    if (!res.ok) throw new Error(`The function answered ${res.status}`);
    const { greeting } = await res.json();
    status.textContent = greeting; // text, never HTML: it holds a name
  } catch (err) {
    // Arcadible's refusal, such as offline or with the function paused: the
    // request never reached the function. Say so, and play on.
    // https://developer.arcadible.com/references/arcadible-sdk/functions#codes
    status.textContent = err?.code
      ? `No answer (${err?.code}): try again`
      : String(err?.message);
  }
});

await arcadible.splash.hide();
