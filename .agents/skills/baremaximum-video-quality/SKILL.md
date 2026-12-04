---
name: baremaximum-video-quality
description: Review rendered Baremaximum video with visual, timing, media and delivery evidence.
---

# baremaximum-video-quality

## Checklist
- Render stills first; inspect pixels, all shot contacts, title/caption readability at 360 px, and frames immediately around cuts. Use Remotion Studio for seek/play review; do not infer motion quality from a PNG.
- Verify `ffprobe -v error -show_streams -show_format <file>`: codec, dimensions, exact frame rate, duration, frame count and audio stream. Decode the entire file with FFmpeg to null.
- Check SRT/VTT ordering, Unicode, overlaps, duration and selected boundaries against word timestamps. Check audio loudness/peak if sound is present.
- Re-render fixed frames after changes and document before/after. Separate authoring, render/encode, and QA times.

## Commands/example
`ffmpeg -v error -i out/<slug>/final.mp4 -f null -` should exit zero. Inspect cut frames with `npx remotion still ... --frame=<N>`. `ffmpeg -i ... -af ebur128=peak=true -f null -` reports measured loudness/true peak; it does not prove subjective clarity.

## Failures and limits
Fix actual issues and rerender. A clean probe/decode proves structure only, not beauty, playback or intelligibility. Do not claim you heard audio or watched motion unless you did. Mark unavailable monitors and any interpolated speech cues.
