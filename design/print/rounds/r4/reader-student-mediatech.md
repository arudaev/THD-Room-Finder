# Reader: 2nd-semester Medientechnik student, I building 1st floor

**Scores (campus poster):** visuals 7, message 8, reading 8, overall 7

## The 15 seconds

- **0–2 s:** a big pastel campus from above, then the headline "Freistunde? Finde einen freien Raum." I get it right away. "Freistunde" is exactly my situation in the I building corridor.
- **2–6 s:** my eye drops to the white card. The QR is big and obvious, and the blue door icon matches the app tile. "kostenlos · ohne Konto" removes my two objections.
- **6–15 s:** I go back up to the picture and try to work out why some roofs are dark green. I don't solve it.

Stop, understand, scan: yes, yes, probably. The words and the QR do the job. The picture gets me to stop but adds nothing to the message.

## What works

- **Headline.** Short, a real student word, German first and the English quieter underneath. It is the biggest thing on the page, as it should be.
- **One card for the action.** QR, name, one sentence and the URL sit together on one flat white field. Clean and easy to scan at chest height. The QR is well over 5 cm.
- **It is clearly unofficial.** The "Studierendenprojekt, kein Angebot der THD" pill sits right above the headline, so nobody thinks Marketing made it.
- **It reads as THD.** The long pink blocks, the courtyard building and the water along the top edge echo the drone tile on @th_deggendorf (pink facades, green strips, Donau side). Someone who knows the campus gets "that's us" without a logo.
- **The two posters are one set.** The bottom 45% (pill, two-line headline, card, footer) is identical, with the same lavender wash. Side by side they clearly belong together.

## Do the roof colours read as "free rooms here"?

Not really, at least not on their own. Without a key, a passer-by sees "some roofs are green" and moves on; they could be green roofs, solar panels or just decoration. Deep teal versus light mint is also a subtle difference on a lit corridor wall. The idea is good (it is the app's free colour), but it only pays off once someone already knows the app. The windowless blocks work as a calm, abstract style. They also make the buildings feel more like a board game than like THD, and the real campus is defined by its window bands.

## Anything off or AI-looking

- **Teal roof edges:** a thin cyan, slightly jagged fringe, easy to see on the big courtyard roof and the long middle bar. At 300 dpi on the wall, from 50 cm, it looks like a bad selection mask.
- **People:** small, with red and blue clothes and skin tones. The brief and the sister poster use flat grey silhouettes, so the campus poster breaks that rule.
- **Trees:** the same yellow lollipop tree stamped hundreds of times in perfect rows. It is the most "generated" part of the image.
- **Style mismatch with the café poster:** the focus poster is a warm, painterly interior with depth. This one is a clean isometric toy diorama. The type block holds the set together, but the two illustrations come from different worlds.

## Three costliest things, each with a one-line fix

1. **The roof code is invisible to a stranger.** Add a tiny key next to the art ("dunkel = viele freie Räume · hell = wenige"), or make just one roof teal so it reads as "here".
2. **Aliased cyan edges on the teal roofs.** Re-mask the roofs with an anti-aliased edge (or a slight inner feather) in the same tone as the roof, not cyan.
3. **The coloured people break the grey-silhouette rule and the set.** Recolour all figures to flat `#9AA0A8`, as on the focus poster.

Minor: thin out and vary the tree rows (size, gaps) so they look less copy-pasted. That also closes some of the style gap with the café poster.
