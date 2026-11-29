// links-invite: invite a friend, straight into your game, by a link.
// https://developer.arcadible.com/build/invites
//
// Also: nothing. The SDK is the hosted script, in index.html.

const status = document.getElementById("status");
const invite = document.getElementById("invite");

await arcadible.init({ splash: true });

// The game's place to share: here, a color for the page.
let hue = Math.floor(Math.random() * 360);

// The link this run was opened with, or null. Anyone can make a link, so
// check what it carries before using it, as anything a player typed.
// https://developer.arcadible.com/build/invites#open
const link = arcadible.context?.link;
if (Number.isInteger(link?.data?.hue)) {
  hue = link.data.hue % 360;
  const mine = link.by?.id === arcadible.players.primary?.id;
  // A name is the player's own words: text, never HTML. A guest has none.
  status.textContent = mine
    ? "Your own invite"
    : `${link.by?.name ?? "A friend"} invited you`;
}
document.documentElement.style.backgroundColor = `hsl(${hue} 50% 25%)`;

// Off Arcadible there's no one to share with: no button there.
// https://developer.arcadible.com/build/invites#without
invite.hidden = !arcadible.build;

// From the player's own press: Arcadible opens the share sheet, with the game
// paused under it, and resolves once the player is done.
// https://developer.arcadible.com/build/invites#share
invite.addEventListener("click", async () => {
  try {
    const { how } = await arcadible.links.share({
      data: { hue },
      text: "Come and see my color",
    });
    if (how !== null) status.textContent = "Invite sent";
  } catch {
    // Offline, `unavailable`: say so, and play on.
    status.textContent = "Couldn't make a link right now";
  }
});

await arcadible.splash.hide();
