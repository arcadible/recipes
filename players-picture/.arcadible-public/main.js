// players-picture: the player's name and picture, and a guest's.
// https://developer.arcadible.com/build/players
//
// Also: nothing. The SDK is the hosted script, in index.html.

const picture = document.getElementById("picture");
const name = document.getElementById("name");

await arcadible.init({ splash: true });

// Who's playing: someone logged in, a guest, or null off Arcadible. The same
// for the whole run.
// https://developer.arcadible.com/build/players#primary
const player = arcadible.players.primary;

// A name is the player's own words: show it as text, never as HTML, and have
// words of your own for a guest, and for a player with no name.
// https://developer.arcadible.com/build/players#name
if (!player) name.textContent = "No one: this isn't Arcadible";
else if (player.guest) name.textContent = "Hi, guest!";
else name.textContent = `Hi, ${player.name ?? "player"}!`;

// Their picture, as an image: Arcadible's stand-in for a guest, or a player
// with none of their own, so there's no fallback to draw.
// https://developer.arcadible.com/build/players#pictures
if (player) {
  try {
    const [image] = await arcadible.players.pictures([player]);
    if (image) {
      picture.src = URL.createObjectURL(image.blob);
      picture.onload = () => URL.revokeObjectURL(picture.src);
      picture.hidden = false;
    }
  } catch {
    // Off Arcadible, `unsupported`: draw a placeholder of your own there.
  }
}

await arcadible.splash.hide();
