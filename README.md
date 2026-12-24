# Lao Maths Thinkers · Grade 1 to Grade 6 (M1)

Free, interactive maths-thinking practice for pupils in Laos. It opens in English, and the **EN | ລາວ** switch turns
every page into Lao, including the words inside the drawings.

**Live site:** https://computing.sg/mathla/ (once GitHub Pages is enabled for this repository)

- **Let's Explore** (ມາຄົ້ນຫານຳກັນ): worked examples, one step at a time
- **Remember**: the key ideas in a few sentences
- **Practise**: questions marked Warm-up, Practice or Challenge, with a hint after a wrong first try and a worked solution after the second
- **Stars** for each topic, saved only in the child's own browser

Pupils meet **Khaen** (ແຄນ), a young saola, and four friends: **Anou** from Vientiane, **Dao** from Pakse, **Seng**, who is
Khmu, from Luang Namtha, and **Mai**, who is Hmong, from Phonsavan. Money is in kip.

## Maths that lives in Laos
Eight pages were written for this edition, where something from Lao life is the subject of the maths:

| page | what it is about | maths |
|---|---|---|
| Lao Numerals (Grade 1) | ໐ to ໙ on gates, calendars and banknotes | place value |
| Ready for the Boat Race (Grade 2) | pairs of paddlers and one steersman | odd and even, patterns |
| How Many Motorbikes? (Grade 3) | a traffic count at the school gate | tally, bar chart, chance |
| Weaving a Sinh Border (Grade 3) | the pattern unit of a woven hem | symmetry, division with remainder |
| The Khaen and Its Sixteen Pipes (Grade 4) | the bamboo mouth organ | counting pairs |
| The Mekong Rises and Falls (Grade 4) | the river through the year | line graphs, rate of change |
| Riding the Lao–China Railway (Grade 5) | a real timetable and real distances | time, distance, speed |
| Grandpa's Seventeen Buffaloes (Grade 5) | an old sharing puzzle, set in Champasak | adding fractions |

## Fit with the Lao curriculum
Lao primary school has **five** years, so **Grade 6 here is M1, the first year of lower secondary**. The site says so. We matched
topics to the units in the contents pages of the Ministry's Grade 1 to 5 mathematics textbooks. Many pages are enrichment and say so in
their "Notes for parents and teachers". The full list is in [docs/LAO-ALIGNMENT.md](docs/LAO-ALIGNMENT.md).

## What still needs checking
**The Lao text was written by an AI translator. A Lao teacher has not checked it yet.** Terms we are least sure of are listed at the end of
[docs/LAO-ALIGNMENT.md](docs/LAO-ALIGNMENT.md). Corrections are welcome as issues.

## English and Lao
The language choice is kept in `localStorage` (`lamt-lang`); a link with `?lang=lo` or `?lang=en` sets it. The **໑໒໓** button shows numbers in
Lao digits (`lamt-digits`). Stars use the key `lactmath:v1`, so they don't mix with the other country editions.
Lao text writes 2,5 and 125 000, as the Lao textbooks do. In Lao mode the answer boxes read `2,5` as two and a half, never as 25, and they accept Lao digits.

1. **Buttons and headings:** the dictionary in `js/i18n.js`.
2. **Titles:** `i18n/lo/catalog.json`.
3. **Topics:** `i18n/lo/<level>-<unit>.json`, then `node tools/i18n/build.mjs`, which writes `js/i18n/lo/`. If the English changes, the old Lao
   is dropped until it is translated again, so change both and rebuild.
4. **Words in drawings:** `js/i18n/lo/labels.json`, with numbers written as `#`.

## Develop
A plain static site: no build step except the Lao files above.
```
python3 -m http.server     # then open http://localhost:8000
node tests.mjs             # every answer key against the site's own checker
node tools/i18n/test.mjs   # the Lao layer is complete
for f in tools/verify/*.py tools/verify/p*/*.py; do python3 $f | tail -1; done   # answers worked out again independently
```
Grade 4 content is in `js/content/unitN.js`, the other grades are in `js/content/p1/` to `p6/`, the eight Lao pages are in `js/content/laos.js`, and the
pictures are listed in `js/content/pictures.js`. See `AUTHORING.md` for the look of the site and `LOCALISE.md` for names, places, money and Lao terms.

## Credits and licence
Adapted from [SG Maths Thinkers](https://github.com/computingsg/mathsg) by ComputingSG, by way of its Malaysian and Vietnamese editions. Questions and stories are
original; each level's topic order is modelled on the contents list of a maths-thinking workbook, and no text or pictures from it are used. The gouache pictures are AI-generated with Canva.
Khaen, the woven borders and the maths diagrams are drawn in code; the borders are simple shapes of our own, not named traditional designs.

Code: MIT. Content and illustrations: CC BY-NC-SA 4.0, © ComputingSG.
