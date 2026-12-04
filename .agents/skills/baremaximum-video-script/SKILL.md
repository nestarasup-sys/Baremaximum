---
name: baremaximum-video-script
description: Research, structure, preserve and time narration for Baremaximum video projects.
---

# baremaximum-video-script

## Decisions
Keep the supplied script verbatim unless editing is requested. Factual scripts require primary/authoritative sources; quantify geography, units and uncertainty in the spoken wording or nearby context. Separate narrator text from on-screen labels and technical notes.

## Commands and workflow
- Save the approved words to `productions/<slug>/production/voiceover.txt`; record language, duration target and voice source in `script.md`.
- For a WAV and script, run the isolated verified aligner: `py -3.12 out/tubemakers-source/codex/.agents/skills/make-2d-video/kit/tools/transcribe.py --project productions/<slug> --audio out/productions/<slug>/voiceover.wav --script productions/<slug>/production/voiceover.txt --lang pt --model small`. This reads the audio/script and writes `timeline/`; review its match percentage and alignment source.
- Require ≥90% script-word matches. Preserve unmatched original words and inspect them; interpolated timestamps are approximate. Never replace the script with Whisper guesses.
- Inspect options with `py -3.12 out/tubemakers-source/codex/.agents/skills/make-2d-video/kit/tools/beats.py --help`, then run `py -3.12 out/tubemakers-source/codex/.agents/skills/make-2d-video/kit/tools/beats.py --project productions/<slug>`. Phrase boundaries are heuristic. Derive actual shot cues from word/sentence timestamps and inspect cut frames.

## Inputs, outputs and example
Input: sourced topic, intended audience, exact copy and authorized voice. Output: research citations, script, word/sentence JSON, timed storyboard. Split a 44-second narration where semantic changes occur; words from 21.5–29.9 s can support a statistic shot.

## Failures
Below 90%: re-run with correct language/model, inspect source and correct alignments manually while preserving exact script; do not proceed with a silent mismatch. Without speech, use an explicitly silent format or mark the spoken proof blocked.
