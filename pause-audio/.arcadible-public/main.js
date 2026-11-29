// pause-audio: music that starts on a tap, and stops on a pause.
// https://developer.arcadible.com/build/pausing
//
// Also: nothing. The SDK is the hosted script, in index.html.

const status = document.getElementById("status");
let audio = null; // the AudioContext, made on the first tap
let paused = false;

await arcadible.init({ splash: true });

// Browsers start audio only from the player's own tap, click, or key.
// https://developer.arcadible.com/build/best-practices
addEventListener("pointerdown", play);
addEventListener("keydown", play);

function play() {
  if (paused) return;
  if (audio) {
    // Safari can stop the audio itself, such as for a call: a tap starts it
    // again.
    audio.resume();
    return;
  }
  audio = new AudioContext();
  const music = audio.createBufferSource();
  music.buffer = tune(audio);
  music.loop = true;
  music.connect(audio.destination);
  music.start();
  status.textContent = "Playing. Switch tabs, and it stops.";
}

// Arcadible pauses the game when it's hidden, covered, or closing. It can't
// mute the game itself: suspending the AudioContext stops every sound in it,
// and resuming carries on from the same note.
// https://developer.arcadible.com/build/pausing#pause
arcadible.on("pause", () => {
  paused = true;
  audio?.suspend();
});
arcadible.on("resume", () => {
  paused = false;
  audio?.resume();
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
