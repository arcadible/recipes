// values-daily: a daily challenge you publish, with no new release.
// https://developer.arcadible.com/references/arcadible-sdk/values
//
// Also: a challenge to read, one value a day, as `daily/<YYYY-MM-DD>` in your
// values. Under `arc serve` they're the files in .arcadible-data/values/; on
// Arcadible, publish them all with `arc value set --staging` (or
// `--production`).
// https://developer.arcadible.com/references/arcadible-cli/arc-value

const day = document.getElementById("day");
const challenge = document.getElementById("challenge");

await arcadible.init({ splash: true });

// Today, in UTC, from when this run started.
const today = new Date(arcadible.context?.launch.at ?? Date.now())
  .toISOString()
  .slice(0, 10);

// Today's challenge, or, when there's none yet, the last one before it: list
// the keys (never their values), and read the one wanted.
// https://developer.arcadible.com/references/arcadible-sdk/values#values.list
async function latest() {
  const [value] = await arcadible.values.read([
    { scope: "developer", key: `daily/${today}` },
  ]);
  if (value) return value;
  let found = null;
  let after = null;
  do {
    const page = await arcadible.values.list("developer", {
      prefix: "daily/",
      after,
      limit: 100,
    });
    for (const { key } of page.items) if (key <= `daily/${today}`) found = key;
    after = page.next;
  } while (after !== null);
  if (found === null) return null;
  return (await arcadible.values.read([{ scope: "developer", key: found }]))[0];
}

try {
  const value = await latest();
  if (value === null) {
    challenge.textContent = "No challenge yet";
  } else {
    // What you publish is yours, but check it all the same.
    day.textContent = value.key.slice("daily/".length);
    challenge.textContent = String(value.value?.title ?? "");
  }
} catch {
  // Off Arcadible, `unsupported`; offline, `unavailable`: play on without it.
  challenge.textContent = "No challenge today: the free play's open";
}

await arcadible.splash.hide();
