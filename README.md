# Sound Bar

A synthesized 12-pad Web Audio soundboard built with HTML, CSS, and vanilla JavaScript featuring frequency-swept oscillators, live master volume control, and instant voice cancellation.

**Live Demo:** [https://rishav-raj-genx.github.io/Sound-Bar/](https://rishav-raj-genx.github.io/Sound-Bar/)

## Features

- **12 Synthesized Sound Pads:** Plays `Kick`, `Snare`, `Hi Hat`, `Clap`, `Bass`, `Chime`, `Pop`, `Tone`, `Beam`, `Spark`, `Drop`, and `Echo` using pure Web Audio oscillators (`sine`, `triangle`, `square`, `sawtooth`) with zero external MP3 assets required.
- **Master Volume Control:** Smoothly scales gain envelopes from `0.0` (muted) to `1.0`.
- **Instant Stop All:** Halts all currently active audio nodes safely via `#stopAll`.

## Tech Stack

- HTML5 & CSS3 (responsive 3-column / 2-column grid)
- Vanilla JavaScript (`ES6+`, Web Audio API `AudioContext`, oscillators & gain ramps)

## Project Structure

```text
Sound-Bar/
├── index.html   # Soundboard controls and grid container
├── style.css    # Dark theme, pad grid, and mobile breakpoints
├── script.js    # Oscillator synthesis patches, volume scaling, and Stop All handler
└── LICENSE      # MIT License
```

## Running Locally

No build step is required. Serve the repository directory over HTTP:

```bash
python3 -m http.server 8080
```

Open `http://localhost:8080` in your browser.

## Limitations

- Audio patches use basic oscillator frequency/gain envelopes without noise buffers, reverb, or MIDI input mapping.
- No automated test suite is configured.

## License

Licensed under the [MIT License](LICENSE).
