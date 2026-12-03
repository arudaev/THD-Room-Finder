# Reader: illustration art director (campus poster, buildings)

Seat: art director for editorial campus and city posters (isometric, clean
painted worlds). Material read: `rounds/final/thd-room-finder-campus-poster-A4.png`,
`art/campus-vertical.webp`, `rounds/final/thd-room-finder-focus-poster-A4.png`,
`art/focus-vertical.webp` (window crop), `forge/refs/thd-drone.png`,
`rounds/audience-th-deggendorf.webp`, `BRIEF.md`, `forge/README.md`, the
campus boards and `forge/fix/roof_grades.py`.

Pixel locations are in the 1024x1536 art (`art/campus-vertical.webp`).

**Scores now: visuals 6, message 6, reading 7, overall 6.**

## 1. Diagnosis: why the buildings read as toy blocks

The owner is right. The trees, lawns, paths, pond and light all work. The
buildings are the weakest thing in the picture, and they are also the biggest
masses in it. They read as painted cardboard boxes, not as a university.

1. **No facade rhythm at all.** Every wall is a blank plane. Window rows are
   the one cue that tells the eye "building, four storeys, people inside";
   without them there is no storey scale. The `campus-texture` board took
   them out on purpose ("remove every window"). That fixed the smeared
   windows, but it also removed the only thing that made the masses read as
   architecture. Worst cases: the long pink bars (mint bar 222-420 x 195-405,
   deep-teal bar 398-597 x 360-575, grey bar 510-725 x 285-500) and the
   off-white courtyard ring (622-910 x 498-765), whose 280 px of wall carry
   nothing.
2. **Uniform extrusion.** Every block has about the same wall height, 46-50 px
   (top-left cube 345 to 392, deep-teal cube 615 to 665, deep-teal bar end
   525 to 575). On the real campus (drone photo) the pink comb is a storey
   taller than the grey cubes, and the cubes carry a white penthouse box.
   Equal heights are what make it look like a tray of extruded footprints.
3. **No roof edge or cap.** Each roof meets its wall at a hairline. Real flat
   roofs (and the window-view building in the focus art) have a parapet or a
   thick coping band that catches the light, and it gives the block its
   thickness at the top. Without it the coloured roofs look like stickers
   placed on boxes.
4. **Roof furniture is almost gone.** One small unit on the top-left cube
   (150-170 x 300-320), one on the grey block (462-490 x 237-252), one on the
   courtyard ring (780-810 x 638-662). The real roofs carry plant rooms,
   stair cores, skylights and the penthouse. With so little on them, the
   roofs read as flat colour swatches, which is half right (they are the
   data key) and half the problem.
5. **No ground connection.** The walls stop flat on the pink paving. There is
   no plinth, no darker base band, no entrance, no canopy and almost no
   contact shadow (ambient occlusion) at the foot of the walls. The cast
   shadows are faint and lavender, so the blocks float. This is clearest
   under the deep-teal cube (340-475, base at y 665) and the mint slab
   (782-986, base at about y 830).
6. **Wall "texture" reads as felt.** The faint mottle from `campus-texture`
   does not read as render or cladding at print scale. It reads as soft
   material, which makes them look even more like toys. The grey cubes
   (80-205 x 255-395, 306-420 x 410-530) look like grey suede rather than
   the real dark panel cladding with its black ribbon windows and glass
   corner.
7. **Muddled courtyard.** Inside the ring (695-750 x 545-600) a lower grey
   box with its own walls sits in the courtyard. It is hard to read: a court,
   a light well or a stepped roof? The sunken rectangle in the plaza between
   the bars (385-420 x 285-305) has the same problem: a hole with no
   explanation.
8. **Scale cues are present but not doing their job.** People (about 10 px)
   and trees (about 35 px) are correctly sized against a 48 px wall, which is
   about 4 to 5 storeys. But with no windows and no doors the eye has nothing
   on the building to measure them against, so the people do not lend scale.

What is not wrong: the layout (it follows the app map), the camera, the light
direction (sun from the upper left, shadows to the lower right, consistent),
the trees and the graded roof key. Keep all of that.

## 2. The right level of detail for A4 at 1-3 m

At A4 the art is 210 mm wide over 1024 px, so 1 art px is about 0.2 mm. At
2 m the eye resolves about 0.6 mm (one arc minute), so anything under about
3 art px is invisible as an object and only shows as tone. A 6-10 px feature
reads as a mark, and a repeated 3-4 px feature reads as **rhythm**, which is
what we want. The viewer looks at the headline first. The art only has to say
"real THD buildings, sunny, calm" in one glance and reward a closer look in
the café queue.

**Add (in this order of value):**
- **One window language per building family**, as rhythm and not as single
  windows:
  - pink bars: 4 storeys of punched windows in a strict grid, dark slate-blue
    glass, about 3x4 px each, 3 px gaps, one row per storey (about 11-12 px
    per storey);
  - grey cubes: 3 horizontal ribbon windows (dark glass bands, 4-5 px tall),
    plus one full-height glass corner or entrance bay per cube, as on the real
    buildings and the window view;
  - off-white ring and slab: vertical slot windows in pairs, or ribbons like
    the cubes but lighter (pale blue-grey glass) so the ring stays the
    calmest mass.
  Glass gets a single soft sky-gradient tone (no reflections or mullions),
  slightly lighter on the lit faces.
- **A coping band** of 2-3 px on every roof edge, lighter than the wall on
  the lit side, so each block gets a top thickness.
- **A base:** a darker plinth band of 3-4 px, a contact shadow of 2-3 px, and
  one entrance per building (a glass door bay with a thin canopy) facing a
  path.
- **Height variety:** the pink bars one storey taller than the cubes, and a
  white penthouse box on two of the cubes (as in the drone photo).
- **Roof furniture, sparse and neutral:** 1-3 light grey units per roof
  (plant room, stair core), set at least 8 px in from the edge, in a grey
  that `roof_grades.py` cannot mistake for teal. On the grey roofs only, an
  optional small solar field in pale blue-grey; never on a teal or mint roof.

**Keep out:** mullions or frames inside windows, reflections, balconies, signs,
lettering, logos, cars, seating blocks (rejected in `campus-painted-2`), green
roof texture or solar panels on keyed roofs, any gradient on a roof, extra
buildings, the town and the hills, and anything that brings the busy feel of
the drone photo back.

## 3. Three directions

### A. Same map, real facades (detail pass on the approved art)

Keep the art pixel for pixel outside the walls. Add windows, coping, base,
entrances and a few roof units through masked edits driven by computed
guides.
- **Pros:** keeps the approved layout, camera, trees and graded key; cheapest;
  the geometry is computed, so the window grids follow each face exactly; it
  fixes items 1, 3, 5, 6 and partly 4; and each building can be checked on
  its own.
- **Cons:** still a map view from high up, so the faces stay small (about 50
  px tall) and the detail is rhythm, not architecture. Height variety (item 2)
  means repainting roofs, which costs more.
- **AI-error risk: low to medium.** Masked edits on walls only, with a guide,
  are what the forge already does well (the room front-row fix). Typical
  failures: window rows that drift off the guide, windows painted across
  corners, wrong storey counts. All visible and fixable per mask.

### B. Lower oblique, the window-view angle

Re-stage the campus at about 30-35 degrees elevation, like the drone photo
and the focus window. The facades become the subject: glass curtain walls,
cladding, the pink comb.
- **Pros:** carries the focus poster's look over most directly; the sister
  posters would feel like one set; the buildings become real architecture.
- **Cons:** the roofs foreshorten to thin slivers, so **the graded roof key
  stops working** (that key is the poster's link to the app). The layout
  turns into perspective, depth needs a background (town or sky) that the
  brief keeps out, and the board `campus-drone` was already tried and not
  approved.
- **AI-error risk: high.** New camera means the model invents the geometry:
  merged buildings, wrong counts, warped bars, mismatched window grids. The
  computed guides are much harder in true perspective.

### C. Closer crop, built massing, painted over

Build the campus as a simple 3D massing (a small Python or Blender script from
the app's footprints, isometric camera as now, but cropped tighter on the
bars, the cubes and the start of the ring) with exact windows, coping, bases
and roof units. Then let the forge **paint** that render in the window-view
manner, keeping the trees and ground from the current art.
- **Pros:** the geometry is exactly right by construction (heights, storeys,
  windows, entrances); the faces are about 1.5x larger, so the detail reads at
  3 m; the roof key comes from the 3D model's roof IDs, so it is exact and
  needs no colour detection.
- **Cons:** the most work; the step from a flat render to a soft painted look
  can drift towards a CG look, or the model can repaint the geometry anyway;
  the trees and lawns have to be merged back; the tighter crop loses the pond
  and part of the ring.
- **AI-error risk: medium.** The geometry is safe, but the style transfer is
  the gamble. Several rounds are likely.

## 4. Recommendation and step plan: direction A, done carefully

A gives most of what the owner misses at the lowest risk and keeps everything
already approved. Treat C as the fallback if A still looks toy-like after the
detail pass.

### Step 0: freeze the base and log the geometry
- Base picture: the current `art/campus-vertical.webp` as
  `forge/refs/campus-r5-base.png` (record it in `refs/sources.json`).
- Write `forge/fix/buildings.json` by hand: for every building, the visible
  roof polygon corners and the wall foot corners (in art px), its family
  (`bar`, `cube`, `ring`, `slab`), its storey count and its entrance face.
  That is about 13 buildings x 6-8 points. Snap the corners to two isometric
  axes fitted from the long bar edges so the faces are true parallelograms.

### Step 1: computed guides and masks (`forge/fix/facade_guide.py`)
For each visible wall face (the two lit/shade faces per block):
- **Mask:** the wall parallelogram plus 4 px below it (base and contact
  shadow) and 3 px above it (coping), as transparent; the roof plane itself
  stays opaque, so the model **cannot touch the roof colours**.
- **Guide image** (same size as the art, on white): red for the storey lines
  and window rectangles laid out along the face's axes (grid for `bar`,
  ribbons for `cube`, paired slots for `ring`/`slab`); blue for the entrance
  bay and canopy; green for the coping line and the plinth line.
- Also write a preview overlay (guide over art) to check by eye before any
  paid round.

### Step 2: three masked edit boards (one family each, so a failure stays local)
All with `"mask"`, references `campus-r5-base.png` (THE PICTURE TO EDIT) and
the family's guide (THE LAYOUT GUIDE, "paint on these lines, draw none of
them"), plus the window-view crop `refs/window-view.png` (THE LOOK, for
glass tone, coping and cladding only) and `refs/thd-drone.png` (MATERIALS
ONLY).
- `campus-facade-bars`: the five pink blocks. Asks for a strict punched window
  grid in dark slate-blue glass with a soft sky tone, 4 storeys, a light
  coping band, a darker plinth, one glass entrance with a thin canopy on each
  bar's path side. Avoid list: frames, mullions, reflections, a window across
  a corner, a changed wall colour, any change above the coping line.
- `campus-facade-cubes`: the five grey cubes. 3 dark ribbon windows, one
  full-height glass corner bay, fine vertical panel seams kept very quiet,
  coping and plinth.
- `campus-facade-ring`: the ring and the slab. Pale slot windows, lighter
  glass, the calmest of the three. In the same board, clean the courtyard:
  the inner grey box becomes a plain paved court with one tree (mask the
  court floor only).

### Step 3: roof furniture, separately and deterministic
Do not ask the model for roof units on keyed roofs. Draw them in Python
(`fix/roof_units.py`): small isometric boxes (light grey `#D6D8DE` top,
`#B9BCC4` and `#A2A6B0` sides, 2 px soft shadow to the lower right), 1-3 per
roof at fixed positions from `buildings.json`, at least 8 px from the edges.
Add white penthouse boxes on two cubes the same way. They are drawn, so they
are exact and cannot trip the teal detector (saturation below 15).

### Step 4: height variety (optional, only if step 2 still reads flat)
Raising the bars one storey moves their roofs up by about 12 px. Do it as a
geometry fix rather than with the model: shift each bar's roof patch up in
Python, extend the wall with the guide, and run a masked edit only on the new
wall strip. Check that the cast shadows stay consistent (sun upper left).

### Step 5: keep the graded roofs and the key working
- Run `fix/roof_grades.py` **after** the facade edits, on the new picture,
  with `--show`, and check that the label order still matches the intended
  levels (largest roof first). The facade edits must not change any roof
  area, but the model can bleed a few pixels of teal into the coping; the
  opaque roof in the mask prevents most of it.
- The seam line in `roof_grades.py` is hard-coded at `(762,646)-(721,672)`
  for the ring. Check it still lands on the seam; if the ring's coping
  changes, move it or make it come from `buildings.json`.
- Roof units are drawn after grading, so they do not split the teal
  components.
- Make sure the key labels in `compose.py` (`roof_key`) still match the three
  tones by sampling one roof of each level after the run.

### Step 6: check the poster as a poster
- Print or view `compose.py`'s A4 output at 100 % and then at 25 % (about 2-3 m
  away). Pass: at 25 % the blocks read as "four-storey buildings with
  windows", the window rows read as fine stripes and not as noise, and the
  roof colours are still the strongest colour signal in the art.
- Fail and stop: windows louder than the roofs, any window on a roof, a
  corner where two window grids meet badly, any building changed in shape.
- Then repeat for `campus-square` (the sticker) from the same
  `buildings.json`, with its own corner points.

## 5. Scores now

| | Score | Why |
|---|---|---|
| Visuals | 6 | Lovely light, trees and palette; buildings are blank extrusions with no top, base or storeys, so the main masses look like toys. |
| Message | 6 | "This is THD" only half lands: the layout is right, but nobody recognises THD by footprints; they recognise the pink four-storey comb with its window grid and the dark cubes with ribbon windows. The graded roof key works. |
| Reading | 7 | Calm, clear hierarchy, headline unbothered; the art does not compete. The courtyard box and the plaza hole cause small "what is that" moments. |
| Overall | 6 | A good base, one detail pass short. Direction A should bring it to 8 without risking what is approved. |
