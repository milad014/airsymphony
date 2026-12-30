# Implementation Roadmap

## Phase 0 — Foundation
- [x] Create public repository and feature branch.
- [x] Record product direction and architecture.
- [ ] Scaffold React + TypeScript + Vite application.
- [ ] Add linting, formatting, and basic CI.

## Phase 1 — First playable prototype
- [ ] Camera permission flow and mirrored preview.
- [ ] MediaPipe two-hand tracking (21 landmarks per hand).
- [ ] Left/right hand normalization and tracking confidence indicators.
- [ ] Landmark smoothing and motion feature extraction.
- [ ] Audio unlock flow and low-latency synth voice.
- [ ] First two-hand mapping profile: left hand anchors harmony; right hand plays melody.
- [ ] Start/stop performance control and panic mute.

**Acceptance criteria:** both hands remain independently tracked during normal movement; the user can produce repeatable musical notes and continuous expression; camera frames remain local; no runaway notes after hand loss; motion-to-sound latency is measured and documented.

## Phase 2 — Musical expression
- [ ] Scale/key selection and quantized pitch mapping.
- [ ] Chord and harmony engine.
- [ ] Velocity-sensitive articulation and note release.
- [ ] Inter-hand distance macros and configurable gesture mappings.
- [ ] Calibration, smoothing, hysteresis, and sensitivity settings.
- [ ] Preset save/load.

## Phase 3 — Real instruments
- [ ] Instrument adapter abstraction.
- [ ] Sampled piano preset with documented sample license.
- [ ] Sustained violin/strings engine with bow-like expression.
- [ ] Cello, synth, and pad presets.
- [ ] Instrument switching without audio glitches.

## Phase 4 — Product quality
- [ ] Visual hand-landmark overlay and mapping visualization.
- [ ] Accessibility and seated/standing calibration profiles.
- [ ] Audio latency and CPU profiling on Ubuntu laptop hardware.
- [ ] Tauri 2 desktop packaging for Ubuntu.
- [ ] Automated tests for mapping math, smoothing, and note lifecycle.

## Initial non-goals
- No cloud-based video processing.
- No requirement for a discrete GPU; tracking should use CPU/WebGL/WebGPU paths supported by the browser.
- No MIDI/Bitwig integration required for the first playable release (can be added later).
