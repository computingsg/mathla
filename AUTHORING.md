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

## Marking and saved progress
- **Where:** `js/marking.js` decides what is wrong with an answer and holds every feedback sentence (`SAY`). `js/units.js` holds the units in English and Lao. `js/store.js` holds what counts as solved alone, solved with help, or solution opened. `js/engine.js` only draws the question. The Lao for all of them is in `js/i18n.js`. Shared with mathsg, so carry fixes over in both directions.
- **Units:** the engine reads the unit from the text beside the box: `{0} cm`, `{0} ນາທີ`. A bare number or that unit is accepted, any other unit is not. If the unit is not printed right after the box in both languages, set `unit: 'days'` on the blank. `tests.mjs` fails when English and Lao disagree.
- **Kip:** in a `{0} kip` box, `30 ພັນ` and `30k` mean 30,000. In a `{0} thousand kip` box, `30`, `30 ພັນກີບ` and `30 000 kip` are all right, and `30 kip` is a unit slip.
- **Counting words:** any Lao classifier may follow a number (`7 ໜ່ວຍ`), because more than one can be correct.
- **Tries:** only a wrong value uses up a try. An equal but unsimplified fraction, another unit, a zero denominator or an unreadable answer gets its own message.
- **After changing `engine.js`, `marking.js`, `units.js`, `store.js`, `lesson.js`, `labels.js`, `i18n.js`, `style.css`, or a lesson file that other new files depend on:** change the `?v=` date everywhere (`grep -rn "?v=" js index.html tools`), or returning visitors may get a mix of old and new files.
- **After adding, moving or renaming a topic, a question id or a topic picture:** run `node tools/summary.mjs`. The site first loads only `js/content/summary.js` (topic ids, question ids, pictures) and fetches a topic's own unit file when a pupil opens it (`js/content/load.js`). `tests.mjs` fails while the summary is out of date. The local words are built the same way, one file per topic, in `js/i18n/lo/topics/`.

## Lesson pages: section links and data tables
- **Section links:** `js/lesson.js` draws the strip that stays in view (example, key ideas, current question). They are buttons, not `#` links, because the router uses the part after `#`.
- **Graphs:** the chart helpers in `laos.js` and `data-chance.js` add "Read this graph as a table" (`js/datatable.js`). Put in it only what the graph shows, never the answer. Its words go in `js/i18n/lo/labels.json`.
- **Narrow phones:** check 320, 360 and 390 px in both languages. Nothing should be wider than the screen.
