# Reader: AI error hunter (round 2)

Scope: `focus-art.webp` and `campus-art.webp` (1024x1536), with the two A4 posters for context. Coordinates are (x, y) in the 1024x1536 art. Method: PIL crops upscaled 2-4x, with a separate check of every chair, table, the figure, wall graph, window, floor light, buildings, trees and paths.

What I looked for, based on known failure modes: miscounted or misplaced furniture legs, objects passing through each other, people who don't actually sit on their seat, occlusion order, scale against distance, shadow direction and consistency (AI tends to make shadows uniform or leave them out), perspective lines that miss a common vanishing point, and compositing seams, halos, ghosts and smears.

Severity: **P** = a passer-by would notice, **C** = on a closer look, **X** = only a pixel-peeper.

## focus-art: 6 / 10 (7 errors, 1 a passer-by would notice)

Things that hold up: all chairs have 4 legs where 4 can be seen, and the hidden legs are hidden by plausible occluders. Table legs and corners are consistent with one vanishing point to the right. The far chair is tucked under the back table from the far side and is occluded correctly. The laptop screen faces the person, which means it faces the viewer. Hands sit on the keyboard. There are no halos around the silhouette. The graph and window perspective match the wall.

1. **P: the figure is not sitting on the chair.** The torso hides behind the backrest. The right thigh comes out past the right edge of the seat, the knee ends at about (490, 690) and the right shin and foot stand outside the chair at (450-511, 700-867). At poster size the person reads as perched beside the chair, or in the air behind it, rather than on it. Fix: shift the silhouette about 40-50 px left so that the hips and both thighs sit inside the seat (210-450). Alternatively, redraw the legs going forward under the table so the chair hides most of them.
2. **C: the figure is too large for the furniture.** The top of the head at (360, 365) is about 355 px above the seat (about 720), which is 2.5x the backrest height (577 to 720 = 143 px). The real ratio is about 2x, and the person is farther away than the backrest. The head sits about 70 cm above the tabletop, which means a seated adult about 2.1 m tall. Fix: scale the silhouette to about 80% with the seat as the anchor.
3. **C: the feet point the wrong way.** Both feet point sideways to the right (toes at about (390, 845) and (510, 860)) while the torso faces the laptop and away from the viewer. The left shin is also tucked inside the chair frame (310-360, 755-860). Fix: draw the feet as heels toward the viewer, pointing under the table.
4. **C/X: smudge in the gap between forearm and lap at (415-432, 628-642).** A pale blob breaks the red table apron line, which looks like an inpainting leftover. Fix: clone the apron line and the floor through the gap.
5. **C: impossible sunlight on the window wall.** The window is set in the back wall, yet dappled sun falls on that same wall and on the pillar beside the window (280-700, 150-470). Sun coming through a window can't light the wall the window sits in. The dapples also suggest large, dense canopies, while the trees outside are thin saplings (20-260, 100-400). Fix: take the dapples off the back wall, or soften them to diffuse bounce light. Keep the floor patches.
6. **C: the figure casts no shadow.** The silhouette sits in the sunlit zone but casts no shadow and blocks none of the floor light around its feet (300-520, 840-900), while the chair and table legs have shadows and reflections. Fix: add a soft grey contact shadow under the feet and chair, falling toward the viewer and to the right.
7. **X: the chairs are slightly too tall for the tables.** The middle chair (570-740, 475-710) stands at the same depth as the back table's front legs, but its seat is about 80% of the table height instead of about 60%. The other chairs are about 70-78%. Fix: lower the seats about 10%, or accept it as a stylization.

## campus-art: 7 / 10 (7 errors, 0 a passer-by would notice)

Things that hold up: tree and people shadows all fall consistently to the lower right. Trees and people are at plausible scale (a tree is about 4x a person). Paths connect. The pond banks are clean. The building blocks are coherent. Teal roofs and the missing windows are intentional.

1. **C: buildings cast no ground shadows,** although trees and walkers cast long ones to the lower right. Examples: the grey cube (80-205, 255-395) has nothing at (205-270, 300-420), and the U-building (620-910, 500-765) and the long front block (780-985, 645-830) have almost none. This makes the blocks look pasted on. Fix: add soft shadows to the lower right of every block, with lengths in proportion to the tree shadows.
2. **C: ghost building at the top left (0-100, 0-120).** It's a translucent, see-through slab with cloud reflections showing through and washed-out edges. It reads as a smear or ghost, and the top edge of the poster shows it. Fix: paint it as a plain opaque roof, or fade it fully into the background.
3. **C: lavender haze with a cloud edge at the top right (870-1024, 0-100).** It looks like a fog bank lying on the ground, with a walker at about (895, 60) visible inside it. Fix: replace it with a smooth gradient fade, or restore the ground.
4. **C/X: unexplained sunken rectangle in the plaza (384-427, 284-312).** An open pit with no railing sits beside the long building and reads as a hole. Fix: fill it, or make it a planter.
5. **C: empty striped parking lot (850-1024, 400-650).** It has bays but no cars, on a campus full of walkers. Fix: add a few simple car blocks, or repaint it as plaza paving.
6. **X: stray roof seam on the U-building (720-762, 648-672).** A diagonal line crosses the teal roof where two slabs meet. Fix: remove it.
7. **X: paving grid runs under building bases.** It continues under the U-building's front-left wall and under the left end of the long block (620-800, 690-790). Fix: stop the paving lines at the walls.

Sources: [TechSpot: AI images are getting harder to spot, but physics gives them away](https://www.techspot.com/news/112338-ai-images-getting-harder-spot-but-physics-gives.html), [Afar: How to tell if a travel photo is AI-generated](https://www.afar.com/magazine/how-to-tell-if-a-travel-photo-is-an-ai-generated-fake), [arXiv 2406.08651](https://arxiv.org/pdf/2406.08651v1).
