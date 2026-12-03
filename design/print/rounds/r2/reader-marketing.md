# Reader: THD Marketing and Communications (round 2)

Seat: the office that approves a student's request to hang two A4 posters
(focus poster by the café, building K ground floor; campus poster on the
1st floor of building I by the lecture rooms).

## Decision

**Approve with changes.** The campus poster can go up once the claims and the
disclaimer are fixed. The focus poster needs one more art fix first: the grey
figure looks like an unfinished cut-out.

## Facts checked

| Poster claim | Verdict | Source |
|---|---|---|
| "Freistunde? Hier ist ein freier Raum. / Here's a free room." | **Overclaims.** "Free" means *no scheduled event in THabella*. The docs say plainly that this does not guarantee the door is unlocked or the room empty. The brief says the ground-floor rooms in I are locked, and this poster hangs one floor up. | docs/product/current-features.md, "What 'free' means"; design/print/BRIEF.md (spot table) |
| "Jeder freie Lehrraum der THD / Every free teaching room at THD" | **Mostly true, but too broad.** A room counts if it hosts at least one event in the current Mon–Fri week and is not on the excluded-venue list. The map covers the main Deggendorf campus; some off-campus rooms appear only in the list. "der THD" reads as all THD sites (Pfarrkirchen, Cham and others), and nothing in the repo claims those. The website says "TH Deggendorf" and "laut Stundenplan" in spirit ("straight from the official timetable"). | current-features.md; README.md; website/index.html meta and FAQ |
| "und wie lange er frei bleibt / how long it stays free" | True (duration-first ranking). | README.md "Duration-first"; CLAUDE.md domain/availability |
| "Im Browser · kostenlos · ohne Konto" | **True.** It is a PWA, free and open source, and finding rooms plus focus sessions work without signing in. An optional study profile (email code) exists only for batch features. | README.md l.53; website "No account needed", "Free and open source"; current-features.md "Study profile: Optional" |
| "mit Pomodoro-Timer / with a Pomodoro timer" | **True.** Pomodoro 25/5 is the default focus rhythm, and the session ends before the next lecture. | current-features.md "Focus sessions"; website l.473, l.545 |
| Footer "Daten aus THabella, dem öffentlichen Stundenplan der THD" | **Accurate.** THabella is THD's public scheduling system. The app reads only its public fields and has no official API agreement. "öffentlicher Stundenplan" is fair, but it should not suggest a partnership, and it doesn't. | docs/architecture/thabella-api.md l.3 |
| "Zum Öffnen scannen / Scan to open" | **Slightly off.** Both QR codes decode (OpenCV) to `https://thd-room-finder.vercel.app/about/`, the landing page (HTTP 200), not the app. The printed URL is the app root. The landing page is fine as a target, but "open" promises the app. | decoded from both PNGs; live fetch 2026-12-02 |
| "Inoffizielles Studierendenprojekt, kein Angebot der THD" | True, and consistent with the site: its footer reads "Not an official THD service" and its FAQ says it is a student project using public THabella data. | live /about/ page |

## Could it pass as an official THD poster? Use of the name

- The product name begins with "THD". It sits next to a blue app tile in a
  shade close to the corporate blue, plus a soft "campus world" illustration.
  At a glance from the corridor it could pass as a university notice.
- The disclaimer is correct and bilingual, but it is the *smallest text inside
  the card* (about 40 px at 300 dpi, a 3–4 mm cap height) and grey. At 2 m
  nobody reads it. The only words people take in are "THD Room Finder" and the
  headline.
- There is no THD logo and no imitated THD layout, which is good. The
  Instagram grid (audience-th-deggendorf.webp) is photo-led with orange and
  blue type bars, so the painted-pastel look already sets this poster apart.
- Requested: lift the disclaimer to the level of "Im Browser · kostenlos ·
  ohne Konto" (same size, ink colour), or put "Studierendenprojekt" in the
  headline zone, for example as a small tag over the hook. Keep the footer.

## Does the art represent THD, and is anything embarrassing?

- **Campus:** a pleasant isometric painted campus with teal roofs, the river
  and trees. It doesn't match the real THD layout building for building, but
  it reads as "a campus by the Danube" without pretending to be a map. The
  big L-shaped block at the bottom right is chalk-white while the others are
  pink or grey, so it looks unfinished next to them. Nothing embarrassing.
- **Focus:** the classroom, light and chairs are lovely. The student, though,
  is a **flat uniform grey shape** pasted into a fully painted scene. There is
  no shading or contact shadow, and the chair back cuts across it. It reads
  as a missing person or a placeholder rather than "you". The brief asks for
  flat grey silhouettes, but at this size and in this spot it looks like an
  error. The violet tile grid on the wall (the focus graph) means nothing to
  a passer-by.

## Corridor design quality

- Hierarchy: hook, then English hook, then fix line, then card. That's clear,
  and German first is right for campus. Six text sizes are in play (hook, EN
  hook, line DE, line EN, card title, card lines, disclaimer, URL, footer),
  more than the brief's "three text levels at most".
- Legibility at 2 m: the hook (about 1.3 cm font, bold) reads well. The fix
  line is borderline. Card body, disclaimer and footer don't read at 2 m.
- Consistency: both posters share the card and footer, which is good.
  Typeface is Segoe UI (compose.py l.12, l.27), while the brief and design
  system call for Roboto.
- Print: 2480×3508 px at 300 dpi, A4 PDF (raster), text margins about 1.2 cm.
  The art bleeds to the top and sides, so an office printer will leave a
  white rim of about 4–5 mm. That's acceptable, but print on a printer that
  can bleed or accept the rim. **QR is 4.69 cm**, under the 5 cm floor in the
  brief. It decodes at full resolution even with the centre logo.
- Brief conflict: the brief says *one* poster, and focus stays in the app and
  on the sticker. A second focus poster goes against the student's own brief.
  We'd still approve it for the café spot once fixed.

## Scores

| Poster | Visuals | Message | Reading | Overall |
|---|---|---|---|---|
| Campus | 7 | 6 | 7 | 7 |
| Focus | 5 | 7 | 7 | 6 |

## Three costliest things, with fixes

### Campus poster

1. **"Hier ist ein freier Raum" plus "Jeder freie Lehrraum der THD" overclaim**
   (timetable-free, not unlocked; Deggendorf campus only). Fix: "Jeder laut
   Stundenplan freie Lehrraum am Campus Deggendorf, und wie lange er frei
   bleibt" (EN to match).
2. **The disclaimer is unreadable from the corridor, so it can pass as
   official.** Fix: set "Inoffizielles Studierendenprojekt · kein Angebot der
   THD" at card-body size in ink, or as a tag above the hook.
3. **The QR is 4.69 cm and "Scan to open" lands on /about/.** Fix: grow the QR
   to at least 5.5 cm (shrink the card text column), and either point it at
   the app root or say "Scannen für mehr / Scan to learn more".

### Focus poster

1. **The flat grey figure looks like a cut-out or a missing person.** Fix:
   remove the figure (an empty, waiting chair says "your seat"), or paint it
   into the scene with shading and a floor shadow.
2. **The same disclaimer and QR problems as the campus poster** (small grey
   disclaimer, 4.69 cm QR, "open" leads to the landing page). Fix: the same as
   campus points 2 and 3.
3. **The message drifts from the room claim, and the wall grid is cryptic.**
   Fix: "Finde einen laut Stundenplan freien Raum und lern dort, mit
   Pomodoro-Timer", and drop or simplify the violet tile grid so the eye goes
   to the seat and the hook.
