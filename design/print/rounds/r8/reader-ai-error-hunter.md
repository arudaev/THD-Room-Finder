# r8 campus art: AI-error hunt

Reader: independent AI-error hunter, 3 December 2026.
File: `rounds/r8/campus-art.webp` (1024x1536). Compared against `archive/2026-12-02-standard/campus-art-standard.png`, using a difference mask to find the edited regions and PIL crops upscaled 2 to 6 times.

## What I looked for

These are the error types reported for AI-made and AI-edited architecture images. Perspective and geometry errors: bent rooflines, leaning walls, uneven floor levels. Window rows that don't line up. Poor counting and layout beyond foreground and background. Inpainting seams, halos at hard mask edges, and shadows that ignore the light ([Coohom](https://www.coohom.com/article/common-problems-in-ai-generated-house-elevations-and-how-to-fix-them), [Homestyler](https://pt.homestyler.com/article/trends/how-to-fix-unrealistic-aigenerated-house-elevations), [arXiv 2212.09399](https://arxiv.org/pdf/2212.09399), [DEV](https://dev.to/markk40123/when-a-simple-edit-broke-the-pipeline-costly-photo-ai-mistakes-developers-keep-repeating-256p)).

## What holds up

- Tree shadows all fall to the lower right, and the gable shadows of the bars and the U building agree with them.
- Occlusion is right where it matters. The south (mint) bar hides the library's lower left wall. The library stands in front of the north bar's colonnade: the columns stop at the library roof, and the ones beside it carry on to the ground.
- The colonnade columns stand on the ground and reach the roof slab, one per bay, evenly spaced.
- The cubes are consistent: staggered window strips, one glass corner each, trees correctly in front of their bases.
- The lavender fade below y≈800 is clean, with no leftover marks or edges.
- No ghost of the old simple blocks remains on the edited bars, except item 5.

## Errors

| # | Where (x, y) | What | Severity | Fix |
|---|---|---|---|---|
| 1 | (414–443, 206–221) | A white, dashed, stair-stepped line runs across the top end of the north bar's teal roof. It is the hard edge of the pasted roof polygon, and it shows up as bright dashes against the dark teal. | on a closer look | Repaint the end as a clean 1–2 px parapet line, or feather the fill mask by 1 px. |
| 2 | (462–490, 230–252) | The plant box on the north bar roof has a jagged, aliased white outline. It reads as a sticker, while the roof boxes on the library and the U building are soft. | on a closer look | Anti-alias the box, or paste the library's roof box in its place. |
| 3 | Both long edges of the north bar roof, e.g. (540–600, 300–350); back corner (700–720, 430–445) | The teal fill has no anti-aliasing (visible stair steps), and it stops short of the back edge. A strip of the old lavender roof is left showing, with no parapet there. | only a pixel-peeper | Feather the fill edge and extend it to the parapet line, or draw a thin parapet along the back. |
| 4 | Library roof, back-left edge (510–555, 383–413); column foot (542, 395) | The library roof has no back edge. It fades into a pink wash and merges with the forum paving, so the library reads as a flat slab. The colonnade column at x≈542 appears to stand on the library roof. | on a closer look | Draw the back-left roof edge and parapet, and keep a sliver of forum paving between the roof edge and the colonnade feet. |
| 5 | (382–425, 287–311) | Ghost of the old version: the sunken pit (light well) from the standard art survives in the forum as a lavender parallelogram with nothing to cast it. A colonnade column base sits on its corner (425, 290). | on a closer look | Paint the area over as forum paving, or turn it clearly into the forum's water basin, away from the columns. |
| 6 | Mensa stair tower: top tiers (337–360, 152–190), lower tiers (337–368, 190–268) | The top two tiers of the steel stair tower are narrower than the three below, which is impossible in a parallel projection. The inside of the cage is filled with smeary pink vertical strokes. | on a closer look | Make the tower one constant width and clean the inside to show the wall and the stair flights. |
| 7 | Junction of the grey NW bar and the mint south bar (395–422, 340–362) | The step between the two roofs is mushy. Mint colour bleeds onto a vertical parapet face, and the end wall of the grey bar is half drawn. | only a pixel-peeper | Redraw the step: a pink end wall of the taller bar, then a clean mint roof below it. |
| 8 | Pink bars, forum faces, e.g. NW/south bar (240–560, 200–560); north bar bays (420–700, 220–480) | Every pink facade shows only two window rows with a blank ground floor. The colonnade columns are three storeys tall, so the facade looks one row short, and the building facts say three storeys with even rows. | on a closer look | Add a third (ground-floor) window row on the forum faces, or accept two rows as stylisation. |
| 9 | Teal cube roof, back corner (411, 521) | The back edges of the teal cube roof have no parapet (the teal runs straight to the lawn), and a stray white speck sits at the back corner. | only a pixel-peeper | Add a thin back parapet and remove the speck. |
| 10 | U building courtyard (740–833, 520–607) | Carried over from the old art: the courtyard's inner wall is a big blank cream plane while all outer walls have windows, and the low grey block in the opening makes the courtyard read as a pit. | on a closer look | Add one or two window rows to the visible inner wall. |
| 11 | Cube shadows, e.g. (305–340, 375–405) | Building shadows are much fainter and shorter than tree shadows in the same light. The cubes and bars barely cast any, while the trees cast long dark ones. | only a pixel-peeper | Deepen the building shadows to the lower right so they match the trees' value. |

## Verdict

None of these would stop a passer-by. A viewer at arm's length will probably notice the roof seams on the main teal bar (1, 2), the library roof melting into the forum (4) and the shadow with no source (5). Together they give away a paste-up in the most important building group. Fixing 1, 2, 4, 5 and 6 should bring the art to 9.

**Score: 7 / 10** for "free of visual errors and believable".
11 errors, 0 a passer-by would notice.
