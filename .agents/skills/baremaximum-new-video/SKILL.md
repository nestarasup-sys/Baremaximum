---
name: baremaximum-new-video
description: Prepare a Baremaximum native Remotion production from a brief or existing narration.
---

# baremaximum-new-video

## Inputs and decisions
Accept topic, target length, language, aspect, existing script/audio, intended audience, deadline and any access restrictions. Infer safe defaults for missing creative choices; do not ask for data already supplied. Preserve supplied wording and language. Inspect current workspace and existing compositions before creating files.

## Workflow
1. Create `productions/<slug>/production/` with `status.md`, `research.md` when factual, `script.md`, `voiceover.txt`, `channel-bible.md`, `storyboard.md`, `shot-list.md` and `qc.md`. Store editable TSX under `productions/<slug>/src/`; keep generated/private media under ignored `out/` and `public/local/`.
2. Use `npx remotion compositions src/index.tsx` and `npm run typecheck` to confirm the actual project setup. Do not install a second renderer or add dependencies for a single production.
3. Identify 8–12 narrative beats and meaningful shot changes. Build the scene directly with React/TSX and Remotion; ThreeCanvas/R3F is available. Use absolute frame time and deterministic values.
4. Render three representative stills before the full piece; inspect at 1280 and 360 px, then critique and adjust.
5. Hand off to `baremaximum-video-script`, `baremaximum-video-styles`, `baremaximum-render-video`, `baremaximum-video-sound`, `baremaximum-video-quality` and `baremaximum-youtube-package` as needed.

## Example
For a factual 40-second pt-BR explainer with local narration, record voice permissions, source the factual claim, align its words to the WAV, divide it into 8–12 shots, and build one persistent visual world.

## Outputs and failure handling
Return the project path, real preview/render path, source list, duration, render settings and remaining limitations. If no authorized narration exists for a narratively required spoken piece, stop that gate and mark BLOCKED; never invent a voice or claim an unrendered scene is done. Avoid touching the benchmark composition or infrastructure.
