# AirSymphony

AirSymphony is an experimental, real-time virtual instrument controlled by expressive two-hand movements in front of a camera.

## Product direction

Play music in open space: both hands are tracked continuously, motion is mapped to musical parameters, and an instrument engine turns those controls into sound. The goal is an expressive instrument—not a collection of static hand signs.

## Planned stack

- React + TypeScript + Vite
- MediaPipe Tasks Vision Hand Landmarker (21 landmarks per hand)
- Web Workers for vision processing where supported
- Tone.js / Web Audio API for low-latency audio
- Zustand for application and performance state
- Tauri 2 for an optional native Linux desktop shell

## Current milestone

Architecture and implementation plan are documented in [`docs/architecture.md`](docs/architecture.md) and [`docs/roadmap.md`](docs/roadmap.md). The first implementation milestone is a browser-based two-hand tracking and audio prototype. Sampled piano/violin instruments follow after the interaction model is validated.

## Development

```bash
npm install
npm run dev
```

Camera access requires HTTPS or localhost. Audio playback requires a user gesture to unlock the browser audio context.

## Status

Early development. No camera frames are uploaded by the intended design; hand landmarks are processed locally in the browser.
