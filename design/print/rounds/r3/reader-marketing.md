# Reader: THD Marketing and Communications, round 3

Request: two A4 posters, focus poster at K building ground floor (café), campus
poster at I building 1st floor (lecture rooms).

## Decision

**Approve with changes.** Nothing on either poster is false, and neither poster
can pass as an official THD notice. The changes are small: add a contact line,
make the QR and the printed URL lead to the same place, and soften two art
choices. I would sign off on the corrected files without another full review.

## Facts checked

| Claim on the poster | Verdict | Source |
|---|---|---|
| "Jeder laut Stundenplan freie Lehrraum am Campus Deggendorf, und wie lange er frei bleibt" | True. The qualifier "laut Stundenplan" is honest: the app shows rooms that host at least one class this week and are free in the timetable. It ranks them by how long they stay free. "Jeder" is fair because offices and sports venues are not teaching rooms. | README.md lines 43-65; CLAUDE.md (teaching-room filter); /about/ hero "Every teaching room at THD Deggendorf, straight from the official timetable" |
| "Scannen · im Browser · kostenlos · ohne Konto" | True. It runs as a web app, is free and open source, and room finding needs no account. Sign-in is optional and only for study tables and a profile. | README.md lines 35, 53-54; website/index.html lines 422-423, 443, 636; /about/ |
| QR code | Decodes to `https://thd-room-finder.vercel.app/about/` on both posters (checked with OpenCV), which is the landing page. The printed URL under it is the app root. Both work, but they lead to different pages, and "Scannen · im Browser" suggests the scan opens the app. | decoded from the PNGs |
| "Studierendenprojekt, kein Angebot der THD · Student project, not run by THD" | True, and matches the site: "Not an official THD service" and the FAQ "the university doesn't run it". | website/index.html lines 301-304, 683-684, 707; /about/ footer |
| "Daten aus THabella, dem öffentlichen Stundenplan der THD" | True. THabella is THD's public scheduling system, used without login. Calling it "Stundenplan" simplifies it slightly but does not mislead. | README.md lines 43-46; website/index.html line 640 |
| Campus scope "Campus Deggendorf" | True. Only Deggendorf is covered. Other campuses are a possible later phase, and a few off-campus Deggendorf rooms appear in the list only. | docs/product/later-phases.md line 89; docs/product/current-features.md line 8 |
| No live numbers or room times | Correct, as required by the brief. | posters, BRIEF.md |

## Use of the THD name, and whether it could pass as official

- There is no THD logo, no THD wordmark and no house typeface layout. The
  disclaimer sits directly above the headline on both posters, in both
  languages. A reader cannot mistake these for a university notice.
- The product name "THD Room Finder", next to a blue app icon close to a
  university blue, is the one thing that leans official. Because the disclaimer
  is so close, I accept it.
- The disclaimer pill is small, with a cap height of about 2.7 mm. It is readable
  at arm's length, not at 2 m. That is acceptable, since it only has to be
  readable by the person who stops to scan.
- **Missing:** a responsible person or contact. Posters on campus need a name or
  email for the person responsible, so we know whom to call if it has to come
  down.

## Does the art represent THD

- **Campus:** pink long blocks, grey cubes, green roofs, a pond and tree-lined
  paths. It reads as a softened Deggendorf campus and is close in spirit to the
  aerial shots on THD's own channels (audience reference). Weak points: none of
  the buildings has a window or a door, so up close they read as warehouses or
  containers. The tiny people are coloured, while the brand rule makes people
  grey. Nothing embarrassing.
- **Focus:** a bright study room, a window onto a modern glass building with
  benches, purple chairs and a red table frame. It is plausible for THD and
  pleasant. The flat grey silhouette is deliberate, but at this size, and against
  a richly lit painted scene, it reads as a cut-out or a hole in the picture
  rather than a person. Some viewers will find it eerie. The wall grid looks like
  decorative tiles. No one will read it as a focus graph, but it does no harm.
- **Tone:** "Kein Platz zum Lernen?" hangs next to our café. It could be read as a
  complaint that THD lacks study space. That is mild and I would not reject the
  poster over it, but a softer wording would sit better with us.

## Corridor design

- **Hierarchy:** headline first, then the QR card, then the footer. The picture
  carries the top half. That works, and both posters share an identical lower
  block, which is consistent.
- **Legibility at 2 m:** the German headline has a cap height of about 7.5 mm,
  which reads well at 2-3 m. The English line, at about 5 mm, also reads. The card
  copy, at about 3.3 mm, reads at about 1 m, which is fine for people who have
  already stopped. The footer is about 1.8 mm, close-up only. The card holds four
  text levels (name, German, English, action), one more than the brief's three.
  For the I-building spot, where people walk past, it is dense but not broken.
- **German and English:** German comes first and is darker, English second and
  lighter. The order is consistent across both posters. The copy has no errors.
- **Print readiness:** 2480x3508 px at 300 dpi, true A4. The QR measures 665 px,
  which is 5.6 cm, so it meets the 5 cm minimum. The centre logo did not stop it
  decoding. The text and card margins are about 12-15 mm. The art bleeds to the
  top and side edges, so an office printer will leave a thin white rim there.
  That is acceptable, but a print shop with trim is better.

## Scores (1-10)

| Poster | Visuals | Message | Reading | Overall |
|---|---|---|---|---|
| Campus (I building) | 7 | 8 | 8 | 8 |
| Focus (K building) | 6 | 7 | 8 | 7 |

## Three costliest things per poster, with fixes

**Campus**
1. No contact or responsible person. Fix: add a small line, e.g. "Kontakt:
   <name>, <email>", next to the THabella footer.
2. The QR opens /about/, while the text and printed URL suggest the app. Fix:
   point the QR at the app root, or print the /about/ URL so the two match.
3. The buildings have no windows, so they read as containers, and the people are
   coloured. Fix: add faint window bands to the facades and make the tiny people
   grey.

**Focus**
1. The large flat grey silhouette reads as a cut-out or hole in a fully lit
   painting. Fix: let the window light and floor shadow fall on it, or shrink it
   and move it further back.
2. "Kein Platz zum Lernen?" next to the café can read as criticism of THD's study
   space. Fix: reword it toward the student's search, e.g. "Lernplatz gesucht?",
   and keep the English line in step.
3. The same missing contact line and the same QR/URL mismatch as the campus
   poster. Fix: apply the same two corrections, which cost nothing.

Minor point for both posters: the wall grid on the focus poster and the faded
bottom-right building on the campus poster pull the eye to the upper right
without adding meaning. They are optional to change.
