/* filepath: /Users/eren/Documents/JavaScript/Sound_Bar/script.js */
const sounds = [
  { name: "Kick", type: "sine", startFreq: 140, endFreq: 60, duration: 0.2, gain: 0.8 },
  { name: "Snare", type: "triangle", startFreq: 300, endFreq: 220, duration: 0.16, gain: 0.6 },
  { name: "Hi Hat", type: "square", startFreq: 1800, endFreq: 1200, duration: 0.08, gain: 0.35 },
  { name: "Clap", type: "sine", startFreq: 700, endFreq: 500, duration: 0.14, gain: 0.55 },
  { name: "Bass", type: "sawtooth", startFreq: 80, endFreq: 55, duration: 0.3, gain: 0.7 },
  { name: "Chime", type: "sine", startFreq: 880, endFreq: 1320, duration: 0.25, gain: 0.5 },
  { name: "Pop", type: "triangle", startFreq: 500, endFreq: 700, duration: 0.12, gain: 0.45 },
  { name: "Tone", type: "sine", startFreq: 520, endFreq: 650, duration: 0.18, gain: 0.4 },
  { name: "Beam", type: "square", startFreq: 1100, endFreq: 800, duration: 0.22, gain: 0.42 },
  { name: "Spark", type: "sawtooth", startFreq: 700, endFreq: 1000, duration: 0.15, gain: 0.38 },
  { name: "Drop", type: "sine", startFreq: 240, endFreq: 140, duration: 0.28, gain: 0.65 },
  { name: "Echo", type: "triangle", startFreq: 600, endFreq: 300, duration: 0.24, gain: 0.48 }
];

let audioContext;
let masterVolume = 0.7;
const activeNodes = [];

const padContainer = document.getElementById("pads");
const volumeSlider = document.getElementById("volume");
const volumeValue = document.getElementById("volumeValue");
const stopAllButton = document.getElementById("stopAll");

function getAudioContext() {
  if (!audioContext) {
    audioContext = new (window.AudioContext || window.webkitAudioContext)();
  }

  if (audioContext.state === "suspended") {
    audioContext.resume();
  }

  return audioContext;
}

function playSound(sound) {
  const ctx = getAudioContext();
  const oscillator = ctx.createOscillator();
  const gainNode = ctx.createGain();

  oscillator.type = sound.type || "sine";
  oscillator.frequency.setValueAtTime(sound.startFreq, ctx.currentTime);
  oscillator.frequency.exponentialRampToValueAtTime(sound.endFreq, ctx.currentTime + sound.duration);

  const gainValue = (sound.gain || 0.7) * masterVolume;
  gainNode.gain.setValueAtTime(0.0001, ctx.currentTime);
  gainNode.gain.exponentialRampToValueAtTime(gainValue, ctx.currentTime + 0.01);
  gainNode.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + sound.duration);

  oscillator.connect(gainNode);
  gainNode.connect(ctx.destination);

  const node = { oscillator, gainNode };
  activeNodes.push(node);

  oscillator.start();
  oscillator.stop(ctx.currentTime + sound.duration + 0.05);

  oscillator.onended = () => {
    const index = activeNodes.indexOf(node);
    if (index > -1) {
      activeNodes.splice(index, 1);
    }
  };
}

function stopAllSounds() {
  if (!audioContext) return;

  activeNodes.forEach((node) => {
    try {
      node.oscillator.stop();
    } catch (error) {
      // ignore if already stopped
    }
  });

  activeNodes.length = 0;
}

sounds.forEach((sound) => {
  const button = document.createElement("button");
  button.className = "pad";
  button.textContent = sound.name;
  button.addEventListener("click", () => playSound(sound));
  padContainer.appendChild(button);
});

volumeSlider.addEventListener("input", (event) => {
  masterVolume = Number(event.target.value);
  volumeValue.textContent = masterVolume.toFixed(1);
});

volumeValue.textContent = masterVolume.toFixed(1);
stopAllButton.addEventListener("click", stopAllSounds);