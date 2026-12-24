// pause-audio: music that starts on a tap, and stops on a pause.
// https://developer.arcadible.com/build/pausing
//
// Also: nothing. The SDK is the hosted script, in index.html.

const status = document.getElementById("status");
let paused = false;

await arcadible.init({ splash: true });

// The Arcadible app plays this at once. A browser holds it, silent and at its
// first note, until the player's first tap, click, or key.
const audio = new AudioContext();
const music = audio.createBufferSource();
music.buffer = tune(audio);
music.loop = true;
music.connect(audio.destination);
music.start();

// pointerup, not pointerdown: a finger counts as it lifts, not as it presses.
// Every time, not once: a finger held down or dragged may not count, and
// Safari can stop the audio itself, such as for a call.
// https://developer.arcadible.com/build/best-practices#make-the-first-touch-part-of-the-game
addEventListener("pointerup", play);
addEventListener("keydown", play);

function play() {
  if (!paused) audio.resume();
}

audio.addEventListener("statechange", () => {
  if (audio.state !== "running") return;
  status.textContent = "Playing. Switch tabs, and it stops.";
});

// Arcadible pauses the game when it's hidden, covered, or closing. It can't
// mute the game itself: suspending the AudioContext stops every sound in it,
// and resuming carries on from the same note.
// https://developer.arcadible.com/build/pausing#pause
arcadible.on("pause", () => {
  paused = true;
  audio.suspend();
});
arcadible.on("resume", () => {
  paused = false;
  audio.resume();
});

// A tune to loop, made here so the recipe needs no files: an arpeggio.
function tune(audio) {
  const notes = [262, 330, 392, 523, 392, 330];
  const beat = 0.25; // seconds a note
  const rate = audio.sampleRate;
  const buffer = audio.createBuffer(1, notes.length * beat * rate, rate);
  const samples = buffer.getChannelData(0);
  for (let i = 0; i < samples.length; i++) {
    const time = i / rate;
    const note = Math.floor(time / beat);
    const fade = Math.exp(-6 * (time - note * beat));
    samples[i] = 0.2 * fade * Math.sin(2 * Math.PI * notes[note] * time);
  }
  return buffer;
}

await arcadible.splash.hide();
