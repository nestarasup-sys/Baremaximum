---
name: baremaximum-video-styles
description: Compare real visual directions on identical Baremaximum shot stills.
---

# baremaximum-video-styles

## Inputs and decisions
Use the project Style Bible and `baremaximum-art-direction` references. Start with three narrative representatives: context/wide, close detail, and mechanism/data. Pick five actual renderable treatments with distinct light, material, palette and contrast; Emerald, Ember, Arctic, Sakura and Retro are inspirations. Add a light editorial option when useful.

## Workflow
1. Implement the actual treatments as TSX props/material values; do not make a DSL, mandatory presets, or a look editor.
2. Render the same frame/shot under every treatment with Remotion `renderStill` or `npx remotion still`; preserve real full-resolution PNGs.
3. Build a labeled 5×3 contact sheet and inspect individual pixels at native and 360 px. Ask whether the subject, text hierarchy, contrast and practical light work.
4. Choose and document one direction, make a visible revision, render a before/after still, and retain the comparison locally under ignored `out/`.

## Example
A night street can test city context, warm pavement insert and a 3D heat-transfer diagram; choose a restrained emerald treatment only if each remains legible.

## Outputs and failure handling
Record selected treatment and evidence in `production/status.md`. If a sample fails or looks too similar, revise its lighting/material treatment and render again. A palette-only difference is weak evidence; stills must be actually rendered and reviewed, not inferred from code.
