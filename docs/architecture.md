# AirSymphony — Technical Architecture

## Product principle

AirSymphony is a freeform, two-hand spatial instrument. The primary interaction is continuous motion, not memorizing a fixed set of hand signs. Discrete gestures are reserved for mode changes and safety controls (for example, pause or instrument selection).

## Runtime pipeline

```text
Webcam
  -> MediaPipe Hand Landmarker (up to 2 hands, 21 landmarks each)
  -> Hand normalization + handedness + temporal smoothing
  -> Motion feature extraction (position, velocity, acceleration, finger curl, pinch, inter-hand distance)
  -> Musical mapping profiles
  -> Audio command/event queue
  -> Tone.js / Web Audio voices and effects
```

### Separation of concerns

- **Vision adapter:** owns camera lifecycle and MediaPipe resources; emits timestamped landmark frames only.
- **Gesture domain:** normalizes handedness and extracts stable, frame-rate-independent motion features. It must not know about React or audio.
- **Mapping engine:** converts normalized features into musical intents (note, pitch bend, expression, modulation, effects). Mapping profiles are data-driven and user-configurable.
- **Audio engine:** owns instruments, voices, envelopes, effects, and audio scheduling. It must never wait for React rendering or vision inference.
- **UI:** camera preview, tracking diagnostics, instrument selector, mapping editor, master controls, and calibration.

## Two-hand default performance profile

The initial profile is intentionally configurable and should be validated with real users:

- **Left hand — harmonic anchor:** vertical position selects scale degree/register; horizontal position selects chord/root region; palm orientation and finger spread can modulate harmony density.
- **Right hand — melodic voice:** horizontal position sweeps pitch within the selected scale; vertical position controls expression/brightness; hand velocity controls attack/accent; pinch or finger articulation gates note events.
- **Between hands — interaction field:** distance controls tension/interval spread or a user-selected macro; synchronized movement can control a shared modulation parameter.

A calibration step learns a comfortable neutral zone and reachable workspace. Pitch is quantized to a selected scale by default, with optional continuous pitch bend. Hysteresis, smoothing, velocity thresholds, and cooldowns prevent jitter and repeated triggers.

## Instrument model

Instrument selection happens inside AirSymphony. Each instrument implements a common `InstrumentAdapter` contract with note-on, note-off, expression, pitch-bend, and dispose operations.

Milestone 1 uses generated synth voices to validate interaction and latency. Later milestones add properly licensed sampled instruments (piano, violin, cello, strings, pads) using SoundFont/SFZ or equivalent sample playback. A violin profile needs continuous bow/expression behavior; it should not be represented as a piano-like one-shot patch.

## Performance and privacy

- Camera frames and landmarks stay on-device; no video upload or recording by default.
- Keep vision inference off the React render path; use a worker when the MediaPipe runtime and browser support permit it.
- Use AudioContext scheduling and short control buffers; avoid setState for per-frame audio control.
- Smooth control signals without adding excessive latency. Measure end-to-end motion-to-sound latency on the target laptop.
- Handle camera permission denial, missing camera, lost hand, and audio-context suspension explicitly.

## Deployment shape

Start as a Vite web app served locally. Add Tauri 2 as a desktop shell after the browser prototype is stable. This keeps camera and Web Audio iteration fast while preserving a path to native packaging on Ubuntu.
