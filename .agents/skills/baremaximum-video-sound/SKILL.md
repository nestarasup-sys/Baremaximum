---
name: baremaximum-video-sound
description: Design, generate or mix permitted narration, music, effects and ambience.
---

# baremaximum-video-sound

## Choices
Preserve the supplied/authorized voice. Build a mood/intensity curve across story beats; attach sounds to visible actions or spoken words. Silence is valid when requested. Never imitate a person without permission or upload private audio.

## Available workflow
Use Remotion `<Audio>` and its official audio APIs for timeline playback, or FFmpeg for measured finishing. The archived isolated kit music/SFX tools may be evaluated locally: `py -3.12 out/tubemakers-source/codex/.agents/skills/make-2d-video/kit/audio/music.py --list`; `py -3.12 out/tubemakers-source/codex/.agents/skills/make-2d-video/kit/audio/music.py --mood calm --intensity 0.45 --dur 44 --out out/<slug>/music.wav`; `py -3.12 out/tubemakers-source/codex/.agents/skills/make-2d-video/kit/audio/sfx.py --list`, then `py -3.12 out/tubemakers-source/codex/.agents/skills/make-2d-video/kit/audio/sfx.py --make pop --out out/<slug>/cue.wav`. These tools require local NumPy/SciPy; outputs are generated WAV files. Do not copy the kit renderer into the project.

## Example and QA
Use a restrained bed under the voice, one data cue for a measured chart, and optional location ambience; mix the voice intelligibly, target around −14 LUFS integrated when suitable, check true peak/clipping and duration with FFmpeg. Render a short excerpt and listen if audio monitoring is available.

## Outputs/failures
Record licenses/source, mood plan, cue timestamps, measured loudness and whether listening occurred. If a generator name is invalid, query `--list` and retry; do not claim a failed sound was included. If the voice clips or masks words, rebalance and re-render.
