# Reader: AI error hunter, round 4

**Scope:** `campus-art.webp` (1024x1536). The A4 poster is used only for context: it shows the art at about 0.76x with roughly y < 133 cropped away, and the body block starts near art y ≈ 925.

**Score: 7 / 10** for "free of visual errors and believable". 9 errors, none a passer-by would notice.

## What I checked for

A short search of 2025–2026 write-ups on AI architectural and isometric images turned up these usual faults: odd angles and roof shapes, shadows that disagree with the light, repeated or fused elements, blurred or haloed edges, and seams where an image was edited after generation. I checked the art for each of them with PIL crops at 2–5x, a teal/mint colour mask, edge profiles, per-roof colour statistics and face-brightness checks.

## What holds up (no action)

- **Light is consistent.** Tree shadows fall to the lower right. Every building's left (SW) face is brighter than its right face: grey cube 157 vs 113, teal cube 146 vs 109, annex 230 vs 185. Building shadows fall to the same side as the tree shadows.
- **No teal on walls.** The colour mask finds teal and mint only on the seven roofs, plus the natural water in the canal and pond.
- **Each roof is a single colour.** No roof mixes two of the three levels.
- **Geometry is sound.** Verticals are vertical, wall and roof corners meet, and the isometric angle is the same across all buildings. There are no impossible volumes. The U-shaped block's courtyard and its lower inner block read correctly.
- **People are to scale.** A person is about 10 px tall. A three-storey wall is about 60 px. A young tree is about 50–60 px, so a person is roughly 1/5 to 1/6 of a tree, a little under the quarter in the brief but believable. No ghosts or half-transparent people were found.
- **The fade is clean.** No half-transparent trees, and no shadows without a tree.

## Errors

1. **Beaded cyan halo on every deep-teal roof edge.** The edge runs through 1–3 px of light cyan before reaching teal, for example (201,245,242) then (114,214,203) then teal. At 3–4x it looks like a dotted bead line. Grey and mint roofs have a clean off-white parapet instead.
   - **Where:** U-block top edge at (760,505) and right edge (860–905, 580–615); small teal roof top at (335,183); long teal roof edges (400–595, 360–530); teal cube top edge (345–470, 515–560).
   - **Severity:** on a closer look. About 0.4 mm at print size, but it is the one sign of hand recolouring.
   - **Fix:** erode the teal mask by 1 px and paint a 1–2 px off-white parapet line, matching the grey roofs.

2. **Deep-teal fills are digitally flat.** Inside the roof the standard deviation is about 2–3 per channel. Mint roofs are at 3–17 and grey roofs at 13–28. The teal has none of the painted grain or soft light falloff of the rest of the image, so it reads as pasted on.
   - **Where:** for example (320–350, 195–215) and (380–430, 550–590).
   - **Severity:** on a closer look.
   - **Fix:** blend the original roof's luminance texture back in at low opacity, keeping the teal hue.

3. **Diagonal seam on the U-block roof.** A 1 px lighter line, about (61,171,156) against (36,140,126), runs from the inner courtyard corner at about (762,646) to the outer edge at about (721,672). It looks like two patches meeting.
   - **Severity:** on a closer look.
   - **Fix:** clone teal over it. If it is meant as a wing joint, make it a deliberate thin parapet line instead.

4. **Ghost paving lattice below the U-block.** A ladder-like grid of pale double lines in (675–810, 700–855) runs past the building into the lavender and stops abruptly. It reads as scaffolding or construction lines, a typical AI "path to nowhere". It is inside the printed crop.
   - **Severity:** on a closer look.
   - **Fix:** fade the lattice out together with the ground, or paint it over with pale paving.

5. **Bottom-left trees and shadows float on fog.** The ground has already turned lavender, but the trees and their shadows stay fully sharp and saturated: trees at (180,740), (225,770) and (300,795); shadows at (185–240, 760–800) and (300–355, 800–840). The campus floats instead of dissolving.
   - **Severity:** on a closer look. It may read as a deliberate vignette.
   - **Fix:** apply the same fade ramp to trees and shadows over the last 40–60 px of the band, or remove the outermost trees.

6. **Unexplained sunken pit in the plaza.** A rectangular hole with a blue interior and no railing or stairs sits between the mint bar and the grey blocks at (385–430, 280–305). It looks like a missing paving tile or a void.
   - **Severity:** on a closer look.
   - **Fix:** paint it as flat paving or as a planter.

7. **Pond rim is inconsistent.** The stone rim runs around the top, right and bottom but disappears on the left side (525–540, 130–200), where the water meets the grass directly. Tree trunks also stand on the rim line at (523,140) and (715,205).
   - **Severity:** only a pixel-peeper.
   - **Fix:** continue the rim around the left side and nudge the two trees 3–4 px onto the grass.

8. **Fused tree canopies with hidden trunks.** In the canal-side row at (75–125, 85–120), which is mostly cropped from the poster, and in the dense grove at (830–900, 405–490), crowns merge into blobs and some trunks are missing.
   - **Severity:** only a pixel-peeper.
   - **Fix:** leave it, or separate one or two crowns in the grove.

9. **Shadows and a slab with nothing to cast them, at the top edges.** At top right (850–1024, 0–80), large purple shadows with wavy tree-crown edges have no caster in frame. At top left (0–190, 0–125), a wall-less pink slab carries shadow patches.
   - **Severity:** only a pixel-peeper. Both areas sit above the poster crop (y < ~133), so they do not print.
   - **Fix:** none for the poster. Crop or calm them if the art is ever used uncropped.

## Verdict

The structure, light and scale are believable, which is better than most AI aerials. What gives the image away is the recolouring: the beaded cyan halo, the flat teal, and the seam on the U-block. Fixing errors 1–4 would bring this to about 8.5–9.
