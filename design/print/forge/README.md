# Poster forge

Edits the poster and sticker art in `../art/` with the OpenAI image API. The
script is the forge from THD-AI/paper-studio, with an edit mode for full
pictures (`"background": "opaque"`). Every board is an edit of an existing
picture: keep it, fix only what the board lists.

```bash
cd design/print/forge
npm install
node forge.mjs show campus-simple     # the prompt, and the lint result; free
node forge.mjs draw campus-simple     # one round of candidates; costs money
node forge.mjs approve campus-simple 1 2 "why"
```

`OPENAI_API_KEY` comes from the environment or `dotPrivate/.env`.

## The December 2026 edits

| Board | Edits | Approved |
|---|---|---|
| `campus-simple` | the October campus poster art: buildings replaced by simple masses laid out like the app's campus map, teal roofs where the map is teal | r1 c2, by Alexander |
| `campus-sticker` | the approved campus art, recomposed square | r1 c1 |
| `campus-no-p`, `campus-sticker-no-p` | the two campus pictures without building P | r1 c2, r1 c1 |
| `focus-vertical` | the October focus poster art: painted student, tables and chairs that stand, wall graph lit like the wall | r1 c2 |
| `focus-square` | the same fixes on the focus sticker art | r1 c2, by Alexander |
| `campus-vertical`, `campus-square` | first fixes of the October campus art, replaced by the two above | – |

The input pictures in `refs/` are not committed. Rebuild them from git:
`refs/<name>.png` is the October `../art/<name>.webp` as of commit
4eda1e9, `refs/campus-simple.png` and `refs/campus-sticker.png` are the files of the same name in `out/`,
and `refs/app-campus-map.png` is `website/assets/desktop-map-light.webp`
cropped to the map. `out/manifest.json` records the hashes of every
reference and candidate.

Model: `gpt-image-2.6-sunburst`, quality `xhigh`. One round cost about
$0.15–0.25 at the forge's estimate; the invoice is the truth.
