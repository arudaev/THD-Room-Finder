# Reader: THD Marketing and Communications (round 1)

**Decision: approve with changes.** Both posters may hang in K (café) and I (1st floor) once the disclaimer is made explicit and readable and the two wording points below are fixed. Nothing on them is false. Two phrases lean on THD's authority more than they need to, and the "student project" line is too small and too soft to do its job.

## Facts checked

| Claim on poster | Verdict | Source |
|---|---|---|
| "Find a free room. See how long it stays free." | True. Rooms are ranked by remaining free time. | README.md l.10, l.59-63; /about/ headline is identical |
| "Every teaching room at THD, live from the official timetable" | Mostly true. "Every" means every room that hosts at least one event in the current Mon-Fri week and is not on the excluded-venue list. Data comes from THabella and is cached for 5 min ("live" is fair). The taxonomy includes Cham and Pfarrkirchen, but the map covers only the main campus. The site says "THD Deggendorf". **"official" is the problem**: in a corridor, "THD ... official" reads like endorsement. | docs/architecture/overview.md l.102-107, l.84; shared/thd-room-taxonomy.json (campusKey deggendorf, cham, pfarrkirchen_ecri); docs/product/current-features.md l.8; website/index.html l.404 |
| "Web and Android · free · no account" | True for finding rooms and solo focus. Android is a sideloaded APK (Android 5.1+), not Play Store. It is free and open source with no ads. | README.md l.36, l.53-54; /about/ ("Finding rooms and focus sessions work without signing in") |
| "Pomodoro in a free room or at home, and study tables with friends" (focus poster) | Features exist: Pomodoro 25/5 is the default rhythm, focus at home works from the Focus tab, and study tables exist. **Overclaim in combination**: the same card says "no account", but setting a table needs a study profile and taking a seat needs an email code. | docs/product/focus-sessions.md l.166; docs/product/focus-at-home.md; docs/product/study-tables.md l.25-28, l.117, l.168 |
| URL `thd-room-finder.vercel.app` | Valid. The QR decodes on both posters to `https://thd-room-finder.vercel.app/about/`, which differs from the printed URL but is the better landing. The about page matches the poster claims and says "Not an official THD service". | OpenCV decode of both PNGs; https://thd-room-finder.vercel.app/about/ |
| "A student project · Ein Studierendenprojekt" | True, but incomplete. The site itself says "unofficial" and "the university doesn't run it", and the poster should say the same. | website/index.html l.267, l.684, l.707 |

## Official look and use of the THD name

- The product name "THD Room Finder" is the largest brand mark on both posters, next to a blue app tile close to the THD blue. Add the "official timetable" line, and a passer-by can easily take it as a THD service. The only counterweight is a footer at about 2.5 mm cap height (around 9 pt), 5 mm above the paper edge. At 2 m nobody reads it.
- It does not copy THD's own social design, which uses blue highlight boxes over photos and orange campaign fields (see audience-th-deggendorf.webp), and there is no THD logo. That is good, and the soft painted look already sets it apart.
- Required wording: "Unofficial student project, not run by THD · Inoffizielles Studierendenprojekt, kein Angebot der THD", at least at the size of the "Web and Android" line, inside the QR card under the app name.

## Campus illustration (campus poster)

Plausible without being wrong. The salmon long blocks, grey cubes and planted strips echo the real aerial view in THD's own grid, and with no labels it cannot misplace a building. Teal roofs are brand colour rather than reality. Nobody will mind, though staff may notice. People are tiny coloured walkers, not the grey silhouettes the brief asks for, which is a minor point. Nothing is embarrassing. The interior on the focus poster (glass building, red/blue seating outside, grey faceless silhouette, focus-graph tiles on the wall) is also fine and reads as THD-ish without claiming a real room.

## Design quality

- Hierarchy is clear: art, then the headline (about 9 mm cap height, readable at 3 m+), then the German line, the support line and the QR card. The support lines (about 4 mm) are readable at 1-1.5 m, which is fine for the café queue and marginal for the I-building walk-past.
- English comes first and German second, in lighter grey, on both posters. For a German campus, German should lead or the two should get equal weight. The brief says German first.
- The two posters are consistent: same card, same grid, same footer.
- Print: the QR is 628 px, about 5.3 cm, which is OK and meets the 5 cm rule, and it decodes with the centre logo. The art is full-bleed, so office printers will add a white edge. The footer sits about 5 mm from the bottom edge and will be clipped or crowded on most printers. Keep 10 mm safe margins. A soft fade gradient behind the text contradicts the brief's "no gradients in layout" rule, but it reads well.
- The brief says one poster, because a second competes for the same two seconds. Two different posters in two spots is acceptable here, since each spot gets one.

## Scores

| Poster | Visuals | Message | Reading | Overall |
|---|---|---|---|---|
| Campus | 7 | 7 | 8 | 7 |
| Focus | 8 | 6 | 7 | 6 |

## Three costliest issues per poster, with a fix each

**Campus**
1. The disclaimer is tiny and says only "student project": put "Unofficial student project, not run by THD / Inoffizielles Studierendenprojekt, kein Angebot der THD" in the QR card at 11-12 pt or larger.
2. "live from the official timetable" implies endorsement: change it to "live from THD's public timetable (THabella) / live aus THabella, dem öffentlichen Stundenplan der THD".
3. German is subordinate and the footer sits 5 mm from the edge: give German equal weight or put it first, and move all type inside a 10 mm safe margin.

**Focus**
1. "no account" sits next to "study tables with friends", which need an email sign-in: write "no account to start / ohne Konto loslegen", or drop study tables from the support line.
2. The same disclaimer problem as the campus poster: same fix.
3. The headline is weak bilingual copy ("Focus in it." / "Darin fokussieren." is stiff German): use "Find a room. Stay focused." / "Raum finden. Konzentriert bleiben." and keep the line short for the walk-past in building I.
