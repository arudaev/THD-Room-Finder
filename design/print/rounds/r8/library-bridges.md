# THD main campus: library, bridges, colonnades, south face, east gables

Round 8 research note. Web only, no logins, no downloads of images. Done 2026-12-02.

**Bottom line.** The written web sources say very little about how the buildings look. Most hard geometry here comes from OpenStreetMap: building ways, `building:part` columns and roof slabs with `height`/`min_height`, pulled through Overpass (mirror `maps.mail.ru`, OSM base 2026-12-02T22:43Z). OSM is volunteer-mapped. Treat its heights as approximate, but the layout is detailed and internally consistent. Statements marked **[inference]** are mine. Nothing found mentions a cylinder or a "large dark louvred glass front" on the library, so I could not confirm either.

## Frame of reference

The campus axis runs WNW to ESE, about 27.5° clockwise from east (from OSM geometry). In the text below, "along" means the axis, increasing toward the ESE (east) end. "Across" means perpendicular to it, increasing toward the NNE (north bar). Units are metres in a local frame. The plot I made from the data was a scratch file and is not part of the repo.

| OSM way | What | Along | Across | Height |
|---|---|---|---|---|
| 243200605 | A (north bar, west) | -121..-75 | 53..70 | 14 m, 3 levels |
| 257758426 | B (north bar, middle) | -68..-20 | 55..71 | 14 m, 3 levels |
| 243200606 | C (north bar, east) | -13..93 | 51..68 | 14 m, 3 levels |
| 243200607 | D (south bar, west) | -122..-21 | 1..18 | 14 m, 3 levels |
| (not mapped) | E (south bar, east), "Rohde & Schwarz Forum" since July 2023 | ~-14..~90 **[inference]** | ~1..18 | |
| 228820350 | F (west head building, between the bars) | -129..-77 | 24..47 | 14 m, 3 levels |
| 257758427 | G, `name=Joachim C. Römer - Bibliothek` | 42..68 | 22..45 | 14 m, 3 levels |
| 1227084866 | small free-standing building in the forum | 0..19 | 27..44 | no tags |

OSM tags for every pink building (A, B, C, D, F, G): `building:colour=#E4AE82` (a salmon/peach pink), `building:material=plaster` (on A?, B, D, F), `roof:shape=flat`, `roof:colour=grey`, `height=14`, `building:levels=3`. Source: OSM ways listed above.

The forum is the paved space between the bars, from across ≈18 to ≈51, so about 33 m wide. It is closed by F at the west and G at the east. OSM shows two water basins in it, one on each side of the small building at along 0..19. This matches the architects' "two long bars define the central campus square, head buildings at the end faces with library, computing centre and Mensa close it" and "zwei Wasserbecken vor den Sonderbaukörpern" (world-architects / Schneider + Sendelbach project text, as quoted in search snippets; the page itself returns 403). The landscape architects describe "two long, parallel institute buildings, between them the free-standing library and Mensa", with large-format granite paving and three water channels (landschaftsarchitektur-heute.de, project 1066).

## 1. Library (building G) from outside

What sources support:
- **Name and building.** OSM way 257758427 carries `name=Joachim C. Römer - Bibliothek` and `addr:housename=G`. The THD Quietschie guide 2025/26, p. 91, places the main library in "G-Gebäude". I found no web text explaining the name.
- **Position.** It is free-standing and sits in the middle of the gap between the two bars at the east end of the forum. Its footprint is about 26 m along × 23 m across, nearly square. It stands about 6 m from C to the north and about 4 to 7 m from the south bar line to the south. East of it, about 21 m of open space separates it from the east portico (see §3). Source: OSM geometry.
- **Massing.** 3 levels, 14 m, flat grey roof, same #E4AE82 colour tag as the bars (OSM). Unlike C, D, A, B, F and the south-bar roof behind it, G has no rooftop plant box (2 m metal `building:part`) mapped on it.
- **Floors inside** (th-deg.de/bib, accessibility and floor list): lower ground floor (Untergeschoss), ground floor (entrance, service desk), mezzanine (Zwischengeschoss, with two exhibition walls along its side walls), upper floor (Obergeschoss), and a lift "from the basement up to the second floor". Entry is through a motorised door from a foyer, and the accessible WC G002 is "in the corridor in front of the main library". **[inference]** The library therefore reads from outside as 3 above-ground storeys with a split level inside (EG plus mezzanine). It is entered from an internal foyer or corridor, not straight off the forum.
- **Glass.** A search summary of the HTWK Leipzig library-building database (Bibliotheksbauarchiv) entry for Deggendorf (Schneider & Sendelbach, 1998, library + computing centre) says the library has large glass facades giving views through to the inner courtyard. The entry URL now returns 404, so this is unverified secondhand. Nothing found mentions louvres/lamellae, a dark glass front, or a cylinder. **Not confirmed. Check against photos.**
- **Programme.** The architects' text puts library and computing centre (Rechenzentrum) in the head buildings (world-architects snippet). **[inference]** G may also hold the computing centre, and F the Mensa (next point).
- **Mensa is the other head building.** The Mensa extension (Schneider und Sendelbach, 2019 to 2024) was added on the 1st upper floor, "auskragend über den Wirtschaftshof und nach Westen erweiternd". It is raised on supports, projects about 8 m, has floor-to-ceiling glazing toward the Donaupark, and has a 2nd-floor roof level with a terrace and plant (stbapa.bayern.de project B22H.E1530100.04; StMB press release 2023/105, topping-out). **[inference]** That makes F, the west head building, the Mensa, and G the library at the east.

## 2. Overhead glass bridges

OSM has two small `building=roof` ways with `building:material=glass`, `roof:material=metal`, `min_height=8`, `height=11`. These are the classic way to map an enclosed glazed footbridge (glass walls from 8 to 11 m, metal roof):

| OSM way | Links | Along | Across (span) |
|---|---|---|---|
| 257758429 | **library G (north face) ↔ C** (north bar, east part) | 46..48 | 45..51, so about 6 m span |
| 228820352 | **library G (south face) ↔ south bar** (E, unmapped; this is the stretch past the end of the south colonnade roof at along 40) | 45..48 | 15..22, so about 4 to 7 m span |

- Both sit at the **west end of G** (along 45 to 48, G starts at 42). They line up across the library, so they form one north-to-south line: C, then a bridge, then G, then a bridge, then E. Both are about 2 to 3 m wide. Source: OSM geometry.
- **Level.** Floor at about 8 m on a 14 m, 3-storey building, roughly 4.2 to 4.7 m per storey. **[inference]** That makes them **2nd upper floor (2. OG)** bridges. The library's lift running "up to the second floor" (th-deg.de/bib) fits a 2. OG connection.
- **Lanes inside the bars.** OSM does **not** map overhead bridges across the lanes between A and B, B and C, or D and E. Those lanes are covered at roof level by the colonnade and portal slabs instead (§3). There are ground-level `tunnel=building_passage` footways under the slabs: ways 397057472/473, 397057513/517/523/528, 1222519089/90/1222531019/20.
- **Mensa.** No bridge is mapped or mentioned for the Mensa extension or its roof terrace. The official texts describe only the cantilevered 1st-floor addition (stbapa page; StMB 2023/105).
- **Elsewhere.** Two `building=bridge`, `layer=1` ways (1133836751, 1133836752) link the Glashaus (Mensateria, 2 levels) with ITC2 parts east of Dieter-Görlitz-Platz. They are off the main campus. Way 460823638 is a ground-level wooden footbridge over the Bogenbach north of B, and the landscape text mentions a bridge from the car park over the Bogenbach. Neither is overhead.

## 3. Colonnades and portal slabs

- **Both bars have a colonnade on the forum side.** OSM maps 46 columns as 0.3 m `building:part`, concrete, `height=12.6`. **[inference]** The 0.3 m square is a placeholder, so slender columns:
  - **South-bar colonnade** (forum = north face of D/E): 23 columns at across ≈16, along -73..+37, **5.0 m spacing**. Roof slab way 257758428: concrete-coloured #E4AE82, min 12.6 to 14 m, along -76..40, across 13..17.
  - **North-bar colonnade** (forum = south face of A/B/C): 23 columns at across ≈52, along -72..+37, 5.0 m spacing. Roof slab way 257758430: concrete, #E4AE82, 12.6 to 14 m, along -75..41, across 52..55.
  - Both run exactly between the west head building (F ends at along -77) and the library (G starts at 42). So the colonnades line the forum only and stop at the head buildings. Source: OSM geometry.
  - The columns are full height (12.6 m, nearly the whole 14 m eaves) and carry a thin slab (about 1.4 m deep edge, 3 to 4 m projection) at roof level. **[inference]** The colonnade is a two-storey-plus, giant-order frame, not a ground-floor arcade.
  - This matches the architects' text: "Den Hauptzugang bildet ein Portikus, dessen Säulenreihen an den Längsseiten des Campus als Kolonnadengang fortgeführt werden" (world-architects / Schneider + Sendelbach snippet).
- **East portico (main entrance) at the east gable ends.** Roof slab way 228820351: #E4AE82, `layer=1`, 12.6 to 14 m, along 89..93 (about 4 m deep), across 15..51 (about 36 m long). It spans the whole gap between the east ends of the south bar and C. Under it OSM maps **10 columns, 2 rows × 5**, rows about 2.8 m apart, columns about 5.7 m apart (across 21, 27, 33, 38, 44), also 12.6 m. **[inference]** This is the Portikus main entrance on the Dieter-Görlitz-Platz/ITC2 side. It sits about 21 m east of the library, so G stands inside the court behind it.
- **Small portal slab** way 257758431: #E4AE82, 12.6 to 14 m, along -21..-14, across 0..4. It bridges the lane between D (ends at -21) and E at the south-face line, over passage 397057523. **[inference]** On the north bar, the lanes A/B and B/C are covered only by the colonnade slab on the forum side. No separate portal slab is mapped on their north face.

## 4. South face of the south bar (D/E)

- Web sources: none describe the window pattern or stair towers. The 2014 extension sheet (bauministerium.bayern.de project PDF, Bez und Kock) has only a photo titled "Südansicht" of the **new** buildings, not the 1998 bar.
- What OSM gives:
  - D: 3 levels, 14 m, plaster, #E4AE82, flat roof, length about 100 m.
  - Rooftop plant boxes: metal, 14 to 16 m, on the south half of the roof (ways 334338502, 334338504 on D; 334338501 on E at along 48..69, across 7..14).
  - No projecting stair-tower volumes on the south side (D's outline is a plain rectangle with 11 nodes).
- Behind it to the south are the 2014 Bez + Kock buildings H, I, J, K, L. These are 3 levels with some 4-level parts, OSM `building:colour=grey`, `building:material=concrete`, matching the anthracite, stonemason-worked exposed concrete in the Staatliches Bauamt sheet. They stand on two terrain steps rising toward the Danube dike, with N-S paths from the old campus between them.
- **Unknown: window rhythm, stair towers.** Needs photos (Mapillary/Panoramax or the Commons images "FH-Deggendorf-Seite.jpg" (2006), "HS Deggendorf Park.JPG" (2008, "seen from the Stadthallenpark"), "Hauptcampus der Technischen Hochschule Deggendorf 2018.jpg"). I did not download them.

## 5. East gable ends (toward ITC2 / Dieter-Görlitz-Platz)

- C ends at along 93. **[inference]** The south bar's east end is at about 90, given the portico slab starts at across 15 and E's rooftop box reaches 69.
- The gables are joined by the 36 m portico slab and the 10-column double row described in §3. So from the east the campus reads as a pink-framed gate: two 14 m gable ends with a column-carried roof slab spanning the gap at full eaves height. The library is visible behind it, about 21 m back. Source: OSM. Reading as a gate is **[inference]**.
- Underground footways (`layer=-1`, ways 397057475 and 1370487704) run under this east zone. **[inference]** These are probably links to services or the underground car park.
- Gable surface treatment (windows vs blank) is not documented anywhere I found.

## Sources

- OpenStreetMap via Overpass API (maps.mail.ru mirror), ways 243200605/06/07, 257758426/27/28/29/30/31, 228820350/51/52, 334434455–464, 334436720–765, 334338498–506, 1133836751/52, 460823638, 397057472–528. View any as https://www.openstreetmap.org/way/ID
- Schneider + Sendelbach project text on world-architects.com (https://world-architects.com/de/projects/view/technische-hochschule-deggendorf); read via search snippets, page 403.
- Landschaftsarchitektur heute, project 1066, Neubau der Fachhochschule Deggendorf: https://www.landschaftsarchitektur-heute.de/projekte/details/1066
- THD library page (floors, lift, entrance): https://th-deg.de/bib and https://ec.th-deg.de/en/students/library
- THD Quietschie guide 2025/26, p. 91: https://publish.th-deg.de/quietschie-guide-2025-26/files/basic-html/page91.html
- Staatliches Bauamt Passau, Mensa extension: https://www.stbapa.bayern.de/hochbau/projekte/B22H.E1530100.04.html
- StMB press release 2023/105, Richtfest Mensa: https://stmb.bayern.de/med/pressemitteilungen/pressearchiv/2023/105/index.php
- Oberste Baubehörde project sheet, 2014 extension (Bez + Kock): https://www.bauministerium.bayern.de/assets/stmi/projektdatenbank/iia1_staatlicherhochbau_bauprojekte_stbapa_th_deggendorf.pdf
- Rohde & Schwarz, E building renamed "Rohde & Schwarz Forum" (3 July 2023): https://www.rohde-schwarz.com/de/_256753.html
- HTWK Leipzig Bibliotheksbauarchiv entry (404 now; content known only from a search summary).
- Wikimedia Commons, Category:Hochschule Deggendorf (file list only).

## Open questions for the art

1. Library facade materials (glass vs plaster, louvres, any dark glass front, any cylinder): **unconfirmed**. Only a secondhand "large glass facades" line exists.
2. Exact bridge floor (2. OG assumed from the 8 m underside).
3. South-face window rhythm and any stair towers: unknown.
4. Whether the colonnade slabs are concrete grey or painted pink. OSM tags them both `building:colour=#E4AE82` and `building:material=concrete`.
