# Adding to Lao Maths Thinkers

The general rules for topics, question types and puzzles come from
[mathmy's AUTHORING.md](https://github.com/computingsg/mathmy/blob/main/AUTHORING.md). This page holds what is different here.

## The look of the site
Storybook gouache on cloth. The idea is a sinh: a quiet indigo body and one bright woven border (ຕີນສິ້ນ).
- **Colours** are variables at the top of `css/style.css`: indigo ink, unbleached cotton, and one dye colour for each grade (`--lv`).
- **Borders:** `node tools/weave.mjs` draws `img/weave/*.svg`, one stepped motif for each grade. Use one border on a block, at an edge. Never put text on it.
- **Type:** Bree Serif and Noto Serif Lao for headings, Cabin and Noto Sans Lao Looped for reading. Zero must not have a slash.
- **Shapes:** almost square corners and flat colour. No glossy cards, no emoji in headings.

## Pictures
Every picture is made with the Canva connector from this recipe, then checked at full size:

> Textured gouache storybook painting, matte opaque paint, dry brush strokes on rough paper, earthy indigo, madder red, turmeric and leaf green. [One clear scene in
> Laos.] No text, letters, numbers or flags.

- Anou: short black hair, blue T-shirt. Dao: black bob, yellow blouse. Seng: light-brown skin, short straight black hair, green T-shirt. Mai: black ponytail, red blouse.
- At school: white shirts, dark blue sinh or trousers.
- Khaen the saola is never in these pictures. He is drawn in `js/art.js`.
- Look for stray letters, wrong counts, extra fingers, blocks of flats, sea, and monks or Buddha images used as decoration. Remake the picture if you find any.
- The story and the picture must agree on who is there and what they are doing.
- Save as WebP, 1200 px wide, in `img/pN/<topic>.webp`, and add it with a short description to `js/content/pictures.js` and `i18n/lo/<level>-pictures.json`.

## A new page
1. Something from Lao life should be the subject of the maths, not a new name on an old question. Say where a fact comes from in the notes, and say when numbers are made up.
2. Write the English in the unit file and the Lao in `i18n/lo/`. Words in drawings go in `js/i18n/lo/labels.json`.
3. Add a check to `tools/verify/` that works the answers out again without copying them.
4. Run the tests in the README, and look at the page at 390 px and 1280 px in both languages.
