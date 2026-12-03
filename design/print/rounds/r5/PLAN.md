# Campus poster, round 5: plan

His words (2 December 2026): "campus poster could be better ... my opinion is that it has been over-simplified. specifically the focus of the poster (the buildings)".

## What the readers and the research found

| Source | Verdict |
|---|---|
| THD student who knows the campus ([reader-student-campus.md](reader-student-campus.md)) | 6/10 overall. Agrees: over-simplified. Recognises "the pink" and nothing else. |
| Illustration art director ([reader-art-director.md](reader-art-director.md)) | 6/10 overall. Agrees: the trees, light, layout and roof key work; the buildings read as cardboard boxes. |
| Real-campus research ([campus-references.md](campus-references.md)) | What THD really looks like, building by building, with sources. |

**Why the buildings look like toys** (both readers, with pixel locations in the art director's report):
1. No facade rhythm: every wall is blank, so there are no storeys and no scale. (The windows were removed on 2 December because the AI-drawn ones were smeared.)
2. Every block is the same height; on the real campus the pink bars stand a storey above the grey cubes, and two cubes carry a white roof box.
3. No roof edge: the coloured roofs look like stickers on boxes.
4. Almost no roof furniture.
5. No base: no plinth, entrance or contact shadow, so the blocks float.
6. The wall texture reads as felt or suede, not render or cladding.
7. Two "what is that" spots: the box inside the courtyard ring and the hole in the plaza.

**What makes THD recognisable** (research, section 5): the salmon-pink bars with even window stripes; the dark slate-grey cubes in front with long black window slots and one glazed corner each; the two parallel bands with the river side at the bottom; young trees on lawns stepping up to the dike.

## Plan (direction A: same map, real facades)

Recommended by the art director and supported by the research. It keeps everything already approved: layout, camera, light, trees, the graded roofs and their key.

| Step | What | How | Done when |
|---|---|---|---|
| 0 | Freeze the base | current art as `forge/refs/campus-r5-base.png`; the archived version stays in `archive/2026-12-02/` | recorded in sources.json |
| 1 | Measure every building | `forge/fix/buildings.json`: roof and wall-foot corners in art pixels, family (bar, cube, ring, slab), storeys, entrance side; check each against the research plan (A–L) | each building named and placed |
| 2 | Draw the facade guides | computed, not prompted: pink bars 4 storeys of punched windows; grey cubes 3 ribbon windows + one full-height glass corner; ring and slab paired slot windows in pale glass; 2–3 px roof coping; darker plinth; one entrance with canopy per building | guide overlay looks right to me before any drawing |
| 3 | Paint them in | masked forge edits per building family, walls only, roofs never masked, references: the guide, the window view (style), the drone photo (materials) | windows follow the guide on every face |
| 4 | Height and roofs | pink bars one storey taller, white roof box on two cubes, 1–3 grey roof units per roof, small solar field on grey roofs only | heights match the research |
| 5 | Clean the "what is that" spots | courtyard box and plaza hole: fill or make legible (planter / basin) | gone |
| 6 | Re-grade | `roof_grades.py` and `grey_people.py` again; key unchanged | roofs clean, key matches |
| 7 | Readers | error hunter + campus student + art director | median 8 or better, nothing a passer-by would notice |

Out on purpose: mullions, reflections, signs, logos, cars, seating blocks, solar or green texture on keyed roofs, the town and hills.

Fallback if A still looks toy-like: direction C in the art director's report (a lower, more oblique camera on the same layout).

## His call before starting

1. **Windows come back**, as a clean computed rhythm (step 2), although on 2 December he asked for all windows to be removed. They are the single biggest thing both readers and the research point to.
2. **The courtyard ring and slab at the lower right** are not clearly any of THD's buildings A–L in the research. Keep, or redraw from the Lageplan?
