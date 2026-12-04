---
name: baremaximum-render-video
description: Render native Remotion scenes, previews, stills and alternate aspect ratios.
---

# baremaximum-render-video

## Inputs
Confirm composition ID, actual duration/FPS/dimensions, local media paths, render location and desired codecs. Read `remotion-render` and `remotion-studio` official Skills for current commands.

## Commands
- Discover: `npx remotion compositions src/index.tsx`.
- Preview/still: `npx remotion still src/index.tsx <CompositionId> out/<slug>/preview.png --frame=...`.
- Render: `npx remotion render src/index.tsx <CompositionId> out/<slug>/final.mp4 --codec=h264 --crf=18`.
- Frame-driven scenes use `useCurrentFrame()` and `useVideoConfig()`; use `Sequence` for authored cue ranges, `<Audio>` for media. For vertical work, compose a deliberate 9:16 layout and subject reframe, not just crop a 16:9 master.

## Example
Render a 10-second vertical excerpt as its own composition using a close street detail and moved typography; inspect before exporting.

## Outputs/failures
Save only in ignored `out/`; keep private voice/assets in ignored `public/local/`. Confirm the real command and process exit code. On browser/GPU/codec failure, diagnose the actual log, reduce only justified settings, and do not modify engine/dependencies to force a benchmark. Never report a preview as a final render.
