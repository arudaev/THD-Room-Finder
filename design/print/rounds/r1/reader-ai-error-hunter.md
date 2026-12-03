# Reader: AI-error hunter (round 1)

Scope: `focus-art.webp` and `campus-art.webp` (1024x1536), with the two A4 posters for context. All coordinates are (x, y) in the 1024x1536 art. Each region was cropped and upscaled 2x to 6x with PIL, and I measured pixel values where a seam was suspected.

Things the brief calls intentional were not counted as errors: the flat grey faceless silhouette, the wall grid of squares, the teal roofs and the missing windows.

## What AI illustrations usually get wrong (short research)

- Furniture with too few or too many legs, and objects at the wrong size for their distance (tech.co, "9 Simple Ways to Detect AI Images").
- Chair legs specifically are a common reason stock sites reject AI images (Adobe Community forum, 2025).
- Missing or incomplete large objects, such as furniture and full figures (Runway, "Why do AI images look weird").
- Scale and perspective errors where objects don't sit in a consistent space, and physics violations such as shadows (arXiv 2406.08651, the Northwestern artifact guide).
- Duplicated or mismatched items in a row of things that should be identical (tech.co, PCMag).

Sources:
- https://tech.co/news/ways-detect-ai-images-examples
- https://community.adobe.com/questions-38/ai-images-rejected-because-of-quality-issues-331703
- https://runway.com/resources/why-do-ai-images-look-weird
- https://arxiv.org/pdf/2406.08651v1

Hand editing adds its own artifacts: halos around pasted parts, patches with hard edges, and faded ghosts. I checked for those as well.

## focus-art.webp

Inventory:
- Chair 1 (front): backrest (190-375, 575-745), 4 legs, feet at about (185,897), (263,852), (360,925), (448,880). Faces right and away, pulled out from the front table.
- Chair 2: backrest (570-695, 478-560), 4 legs, feet (565,698), (618,672), (705,710), (732,678). Faces away, pushed in at table 2.
- Chair 3: backrest (810-915, 455-545), seat (765-905, 545-575), 4 legs, feet (753,677), (815,656), (842,698), (915,670). Faces the viewer.
- Chair 4: right edge (935-1024, 538-860), 2 legs visible.
- Front table: top (105-795, 580-650), legs at x 115, 672 and 787, plus a stub at x 424.
- Table 2: top (440-925, 480-520).
- Table 3: right edge (960-1024, 485-530).

1. **The figure is not sitting on the chair.** The seat cushion of chair 1 (375-452, 707-737) is drawn over the figure's thigh. The hips, at about (300-380, 650-700), sit 30 to 80 px above the seat, behind the backrest. Seen from behind and above, the thighs should cover the seat. Instead the seat covers them, so the figure is half inside the chair and half floating. On the poster this is the central motif.
   Severity: **yes**.
   Fix: put the silhouette above the chair layer from the seat line up, lower the hips to the seat (about y 730), and let the thighs lie on top of the cushion with the knees past its front edge (about x 450).

2. **The chair legs run through the figure's lower legs.** The front-right leg (435-455, 730-880) cuts straight through the right shin and ankle (430-510, 740-867). The rear-right leg (355-372, 760-925) crosses the left foot (315-390, 820-865). Together with #1, the chair looks skewered through the person.
   Severity: **yes**.
   Fix: once the figure sits on the seat, move both feet forward of the front legs (right of x 460) so no leg crosses a shin.

3. **The forearm dips through the table edge.** The silhouette's forearm and hand (390-460, 600-622) hang over the front edge and apron of the front table, below the tabletop surface, while the hand types on the laptop.
   Severity: on a closer look.
   Fix: raise the forearm so its underside rests on the table surface (about y 600), or let the table edge cover it.

4. **A table leg stub goes nowhere.** A red leg (418-430, 632-652) appears under the front edge of the front table, disappears behind the thigh, and never reaches the floor. It should reappear in the floor gap between the shins (375-430, 760-830) and it doesn't. The rest of the table has no middle legs.
   Severity: only a pixel-peeper.
   Fix: paint the stub out.

5. **The front table's front-left leg is too short for its depth.** The leg (110-125, 615-820) is 205 px long. The back-right leg (787, 585-810) is 225 px long, even though that corner sits higher on the floor plane. The left leg should be about as long or longer.
   Severity: only a pixel-peeper.
   Fix: extend the left leg to about y 840 and move its reflection with it.

6. **Chair 3 stands inside the footprint of table 2.** Its front feet (y about 698) are on the same line as the table's front legs (705). Its back feet (657-670) are in front of the table's back legs (640). So the whole chair, backrest included, stands under the tabletop, and its backrest (top at y 455) would have to pass through the top. The table's front-right leg (865-877, 520-705) runs through the middle of the seat.
   Severity: on a closer look.
   Fix: move chair 3 back behind the far edge of table 2 (feet at about y 600-630, backrest showing over the top), or pull it out to the front-right so no table leg crosses the seat.

7. **Chair 3 is too large for its distance.** At about the same depth, chair 2 is 1.2x the height of table 2's front leg. Chair 3 is 1.3x, so it comes out about 10% too big; its backrest top (455) sits higher than chair 2's (478).
   Severity: only a pixel-peeper.
   Fix: scale chair 3 to about 0.9 around its feet.

8. **Paste halos around the legs of table 2.**
   - Where the front-right leg crosses chair 3's seat (859-880, 545-575), there are 1-2 px light outlines on both sides of the leg (RGB about 192,142,182 against a seat of about 111,100,167).
   - At the foot of the back-right leg (910-925, 560-645), there is a bright vertical sliver and a blob (RGB about 246,205,217).

   Both are compositing traces.
   Severity: only a pixel-peeper.
   Fix: clone the neighbouring seat and floor colour over the halo pixels.

9. **A backing rectangle behind the wall grid shows.** A lighter panel spans (628-990, 85-395). It has a hard step of 6-10 grey levels at its left edge (x about 630) and its top edge (y about 86). It reads as a pasted patch, not as wall.
   Severity: on a closer look.
   Fix: feather the patch into the wall gradient, or rebuild the wall tone behind the grid.

10. **The figure has no contact shadow and no reflection.** Every chair and table leg has a glossy reflection on the floor. The figure's shoes (315-510, 820-867) have none, and there is no shadow under them, so the figure floats.
    Severity: on a closer look.
    Fix: add a soft dark contact shadow under both shoes and a faint grey reflection to match the chair legs.

11. **The furniture casts no sun shadows.** Strong low sun comes from the left window, and the floor is full of dappled sun stripes, even directly under and to the right of the front table (450-900, 650-950). The tabletops, chairs and figure should cast long shadows toward the lower right. None do.
    Severity: on a closer look.
    Fix: paint soft shadows of the front table, chair 1 and the figure toward the lower right, and darken the stripes that fall in them.

12. **The sunlight on the floor has no window shape.** The light on the floor is pure leaf dapple with no trace of the mullions. Light through a framed window should carry the frame's bars.
    Severity: only a pixel-peeper.
    Fix: add one or two faint diagonal mullion bands to the floor light.

13. **Chair 4 is a different model.** Its backrest (950-1024, 538-700) is a tapered, rounded shell that is wider at the top. Chairs 1-3 have rectangular backrests between two posts.
    Severity: on a closer look.
    Fix: redraw the chair 4 backrest as the same rectangle-with-posts design.

14. **Chair 2's leg spread doesn't match its perspective.** The front-left foot is offset +53 px from the rear-left foot, but the front-right foot is offset only +27 px from the rear-right foot. The chair base is skewed.
    Severity: only a pixel-peeper.
    Fix: move the front-right foot from about (732,678) to about (750,680).

Score, focus-art: **6/10**. The room, light and window view are convincing. The person and the main chair, though, occupy the same space at the centre of the poster, and chair 3 is inside its table.

## campus-art.webp

Inventory:
- Long pink bars at (222-420, 190-400), (398-598, 355-575) and (515-725, 280-500), plus short blocks at (290-430, 145-260), (412-525, 205-320) and (530-622, 400-490).
- Grey cubes at (80-205, 255-390), (213-305, 315-395), (200-290, 390-490), (305-420, 410-535) and (340-475, 515-660).
- An L-shaped courtyard building (625-910, 500-765) and a front bar (780-985, 645-830).
- A pond (525-705, 120-250), a canal (0-250, 0-250), and tree rows and paths. Tree and people shadows fall toward the lower right, so the sun is upper left.

Geometry is consistent across the board: all verticals are vertical, roofs are parallel, joints close, and the courtyard reads correctly. I found no impossible buildings. The errors are about light and editing.

1. **A ghost tree.** A half-transparent tree (993-1008, 190-222) is overlaid on an opaque tree beside it.
   Severity: on a closer look.
   Fix: delete it, or make it opaque and give it its own shadow.

2. **A ghost tree on the canal bank.** A tree (160-175, 175-205) is greyed and semi-transparent among opaque trees.
   Severity: on a closer look.
   Fix: make it opaque or remove it.

3. **Shadows without trees in the fade zone.** The bottom fade fades the trees but not their shadows. The shadows at (440-500, 740-790), (300-350, 810-835) and (120-170, 780-820) are darker than their trees. The tree at (100-125, 750-790) is fainter than its own shadow.
   Severity: on a closer look.
   Fix: apply the same fade mask to the shadow layer, or fade the shadows out first.

4. **Ghost pedestrians.** The figures at (212, 790-810) and (233, 660-672) are semi-transparent smudges.
   Severity: only a pixel-peeper.
   Fix: remove them or make them opaque.

5. **Building shadows are too short next to the tree shadows.** Trees about 30 px tall cast shadows of about 40 px. Buildings 80-120 px tall cast only 20-50 px of lilac shadow, for example right of the bar at (515-725, 280-500) and right of the cube at (340-475, 515-660). One sun can't do both.
   Severity: on a closer look.
   Fix: lengthen the building shadows to about 1.3x their height toward the lower right, or shorten the tree shadows.

6. **The building faces ignore the sun.** With the sun at the upper left, the south-west faces should be clearly lighter than the south-east faces. On the pink bars and the white L-building (625-910, 590-765), both visible faces have almost the same value.
   Severity: only a pixel-peeper.
   Fix: darken the south-east faces by about 10-15%.

7. **The courtyard wall is lit wrongly.** The inner face of the L-building's right wing (750-835, 540-645) faces the sun, yet it carries a diagonal shadow. The sun should light it, and the shadow should fall on the courtyard floor.
   Severity: only a pixel-peeper.
   Fix: lighten that face, and move the diagonal shadow to the courtyard floor (725-795, 595-645).

8. **An unexplained flat blue patch at the top right.** It spans (840-1024, 0-70) and has a scalloped edge. It is more saturated and flatter than every other shadow, and paths run through it unchanged. On the poster it sits right in the top corner.
   Severity: on a closer look.
   Fix: bring it to the lilac value of the other shadows, or replace it with ground.

9. **Ambiguous slab at the top left.** An overexposed white strip with a vertical end face (45-55, 70-120) reads as a floating wall with no base.
   Severity: only a pixel-peeper.
   Fix: give it a ground contact and a shadow, or fade it into the plaza.

10. **A smudge on the grass.** A small dark streak (238-256, 128-138) reads as neither a person nor an object.
    Severity: only a pixel-peeper.
    Fix: paint it out.

Score, campus-art: **8/10**. The architecture is clean and believable. What's left is ghosted trees and people, shadows that disagree in length, and the hard blue patch top right. Nothing a passer-by would catch, but fixes 1-3, 5 and 8 would make it print-safe.
