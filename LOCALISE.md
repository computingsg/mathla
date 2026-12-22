# Localising Lao Maths Thinkers

English first, with a full Lao toggle: Grade 1 to 5 (ປ.1–ປ.5) plus a sixth level, **Grade 6 (M1)**. The owner's instruction: *do the
adaptation carefully, quality before speed, and stay true to local culture.* The site began as a copy of the Vietnamese edition, so a
stray Vietnamese word or custom is a leftover: please fix it.

Primary school in Laos has **five** years, then lower secondary (ມ.1–ມ.4). The government plans to move to six years of primary from
2028–29. Until then our sixth level is **the first year of lower secondary, M1 (ມ.1)**. In running text write "Grade 6 (M1)" the first time
and "Grade 6" after; in Lao "ມ.1".

## 1. The cast (keep the `who:` keys)
| key | name | who they are |
|---|---|---|
| `leo` | **Khaen** (ແຄນ) | the mascot, a **saola** calf (ເສົາຫຼາ, a rare forest animal of the Annamite mountains) named after the khaen, the Lao bamboo mouth organ. "Khaen the saola calf" = "ແຄນ ລູກເສົາຫຼາ". Never a buffalo or an elephant. |
| `weiming` | **Anou** (ອານຸ) | Lao boy from Vientiane |
| `aisyah` | **Dao** (ດາວ) | Lao girl from Pakse in Champasak |
| `arjun` | **Seng** (ແສງ) | Khmu boy from Luang Namtha |
| `chloe` | **Mai** (ໄມ) | Hmong girl from Phonsavan, Xieng Khouang |
Pronouns: Dao and Mai are girls, Anou and Seng are boys.

## 2. Localise the English (edit the unit `.js` files in place)
Keep every question id, option order, topic id and the maths skill. **Local life should be the subject of the maths, not
just a swapped name**: where a question is a bare or foreign scene, give it a Lao situation that makes the same numbers
make sense. Do not force it: a pure-technique drill can stay plain. Every sentence must be true of Laos.
Names of objects inside drawings (`art`) must match the new text; change SVG label words too. If a drawing shows something
foreign (a red lucky envelope, a sea, a metro) adjust its label or shapes simply.

**Money.** Kip only (₭ LAK), no coins, no smaller unit. Notes in use: 500 (rare), 1,000 · 2,000 · 5,000 · 10,000 · 20,000 · 50,000 · 100,000.
**There is no 200,000 or 500,000 kip note**: if a question has one, change the notes and re-verify, keeping the skill.
Write "35,000 kip" in English, "35 000 ກີບ" in Lao. Labels in tight drawings: `35,000 kip` or `35,000₭`; never `đ`, `đồng`, `VND`.
Prices to aim for: khao jee sandwich 15,000–30,000; bowl of foe or khao piak sen 30,000–50,000; sticky rice 5,000–10,000; drink
5,000–15,000; exercise book 5,000–10,000; city bus 10,000; songthaew 10,000–20,000; fruit 10,000–40,000 a kg. Change a
price only if it is absurd, and then change everything that depends on it. "3 thousand kip" (3 ພັນກີບ) is natural for small numbers.

**School.** School year from early September to the end of May or June. White shirt; girls wear a dark blue **sinh** (woven
skirt) with a border, boys dark trousers; older primary pupils may wear a red scarf. Teachers: "Teacher Khamla", "Teacher
Chanthy" (ຄູຄຳຫຼ້າ, ຄູຈັນທີ). Lunch is often at home or from a rice basket. Vegetable garden, rubbish sorting, flag ceremony (Monday),
sports day. Sports: football, katoh (rattan ball, ກະຕໍ້), pétanque (ເປຕັງ, hugely popular), Muay Lao, running, volleyball. Games: spinning
tops (ໝາກຂ່າງ), jump elastic, marbles, ball tossing. "Phù Đổng festival" → school sports day or the provincial schools' games.

**Names** (mix them). Girls: Noy, Chanthala, Latsamy, Manivanh, Bouavanh, Phonethip, Toukta, Nok, Vilay. Boys: Bounmy, Khamphet,
Phonesay, Somphone, Souk, Sone, Vong, Thongdy, Keo. Hmong: Tou, Xeng, Pao, Yer, Chue, Kia. Khmu and others: Bounpheng, Kham, Ta, Lar.
Adults: Aunt Noy (ປ້ານ້ອຍ), Uncle Souk (ລຸງສຸກ), Grandma Kham (ແມ່ເຖົ້າຄຳ), Grandpa Bounmy (ພໍ່ເຖົ້າບຸນມີ), Mr Somphone, Mrs Latsamy.

**Places.** Laos has **no sea**: beach, ship, harbour, island resort → the Mekong, a sandbank, a long-tail boat, a river landing,
Si Phan Don (Four Thousand Islands: Don Det, Don Khong), Nam Ngum lake. Vientiane (Patuxay, Pha That Luang, the Mekong promenade
and night market, Talat Sao morning market, Buddha Park), Luang Prabang (Nam Khan, Mount Phousi, night market, Kuang Si
waterfalls), Vang Vieng (Nam Song, limestone hills), Phonsavan and the Plain of Jars, Savannakhet (dinosaur museum), Thakhek
(Konglor cave), Pakse and the Bolaven Plateau (Paksong coffee, Tad Fane), Champasak (Vat Phou), Khone Phapheng falls, Luang Namtha
(Nam Ha forest), Phongsaly (old tea trees), Houay Xai, Xam Neua and Houaphanh (weaving), Sayaboury (elephants), Salavan, Sekong,
Attapeu. Zoo → Lao Zoo near Vientiane, or the elephant centre at Sayaboury. Keep distances and geography true: real distances
from Vientiane by railway: Vang Vieng 123 km, Luang Prabang 239 km, Muang Xai 339 km, Boten 406 km. If a question needs a distance you are not sure of,
say "two towns" or "a village and the market".
**Homes:** wooden stilt house, brick village house, a shophouse in town. Few tall flats: turn "Block B, floor 12" into a guest house, a
school building or numbered village houses with small numbers, unless the maths needs many floors (then an office tower in Vientiane).
**Transport:** tuk-tuk, songthaew (shared pick-up), motorbike, bicycle, green city bus, minivan, long-tail boat, slow boat, ferry, the
**Lao–China Railway** (EMU trains Vientiane–Vang Vieng–Luang Prabang–Boten). No metro, tram or cable-car lines. Airport: Wattay.
**Food:** sticky rice (khao niao) in a bamboo basket (**tip khao**), laap, tam mak hoong (papaya salad), ping kai (grilled chicken), khao piak
sen (thick rice-noodle soup), foe, khao poon, khao jee (baguette sandwich), mok pa (fish in banana leaf), khao soi (Luang Prabang), kaipen
(river weed), khao tom (sticky-rice parcels), khanom khok (little coconut cakes), nam wan (sweet coconut dessert), sugarcane juice, coffee and
tea from Paksong. Fruit: mango, tamarind, banana, papaya, watermelon, rambutan, longan, jackfruit, pineapple. River fish, not seafood.
**Animals:** water buffalo, ducks, chickens, pigs, elephants, gibbons, river fish.
**Festivals:** Pi Mai Lao (Lao New Year, 14–16 April: water, sand stupas, flowers), Boun Bang Fai (rocket festival, May–June),
Boun Suang Heua (boat racing, October), Lai Heua Fai (boats of light, Luang Prabang), That Luang Festival (November), Boun Khoun
Khao (rice harvest), Hmong New Year (around December: ball tossing, songs, embroidered clothes), Khmu New Year, National Day (2 December), Children's
Day (1 June), Teachers' Day (7 October). The **baci / sou khuan** ceremony ties white cotton strings on wrists; no red lucky envelopes. Chinese or Vietnamese-Lao families may appear now and then.
**Crafts:** weaving (sinh, mat mi/ikat, borders with diamonds, hooks and naga), bamboo baskets, saa paper, pottery, silver, Hmong story cloth.
**Values, lightly:** helping one another (ສາມັກຄີ), respect for elders and teachers (nop greeting), sharing food, saving, caring for forest and
river. Say nothing political. Monks, temples and Buddha images: respectful background only, never counted, raced or priced. Never use war,
bombs, UXO, opium, gambling or alcohol. Minority peoples are ordinary modern children, not exotic.
**Weather:** rainy season May–October, dry and cool November–February (cold mornings in Phonsavan and Phongsaly), hot March–April. No snow, no typhoon coast.

**Stories from elsewhere** (Gauss, Königsberg, Archimedes, Cao Chong's elephant…) may stay as world stories told honestly, with
the friends in Laos. Folk rhymes and customs from elsewhere must be replaced by a Lao setting with the same maths; never
present them as Lao tradition. **Do not invent "Lao traditions" or facts.** If unsure, make it an ordinary everyday scene.

**Adult notes (`adult`)**: replace GDPT references with the Lao textbooks (§5): "Lao curriculum link: Grade 4, Unit 14 (adding and
subtracting fractions)", "Enrichment: …", or "Beyond primary: usually M1 or later". you may give the Lao term
in Lao script. Keep common mistakes and tip. `catalog.js` files are done centrally; if a topic title must change, change it in your file and report it.

## 3. Translate to Lao (a JSON file, not the JS)
After your English is final, per unit file:
`node tools/i18n/extract.mjs js/content/p1/unit1.js > /tmp/<you>/p1-unit1.en.json`, then write `i18n/lo/<level>-<unitfile>.json`
(e.g. `i18n/lo/p1-unit1.json`; Grade 4 files in `js/content/` are `i18n/lo/p4-unit4b.json`) with **the same keys** and Lao values. Translate
every key yourself, sentence by sentence; no transliteration from Thai or machine word-swapping. Then
`node tools/i18n/build.mjs --check i18n/lo/p1-unit1.json` until there is no MARKUP MISMATCH, UNKNOWN KEY or MISSING, and read every NUMBERS DIFFER.
Write big files in several parts and merge with a script.
- **Real Lao, not Thai in Lao letters.** Use Lao words and Lao spelling (ຫຼ, ໜ, ໝ; ຈຳ with ຳ; the vowel-mark order of Unicode Lao; no ร, no ຣ except in names and
  loanwords such as ກຣາບ, ກຣາມ). Lao: ບໍ່ (not ໄມ່), ຫຍັງ (not ອະໄຣ), ເຮັດ, ເວົ້າ, ເບິ່ງ, ຢູ່ໃສ, ຈັກ, ເທົ່າໃດ, ແມ່ນ, ທັງໝົດ, ໝາກ + fruit (ໝາກມ່ວງ mango, ໝາກກ້ວຍ banana, ໝາກໂມ
  watermelon, ໝາກນັດ pineapple, ໝາກຂາມ tamarind, ໝາກພ້າວ coconut, ໝາກຫຸ່ງ papaya, ໝາກເງາະ rambutan, ໝາກກ້ຽງ orange), ກະຕ່າ basket, ເຂົ້າໜຽວ, ໄຂ່, ປາ, ຄວາຍ, ງົວ, ໂຮງຮຽນ, ນັກຮຽນ, ຕະຫຼາດ,
  ເຮືອນ, ລົດຖີບ, ລົດຈັກ, ເຮືອ, ລົດໄຟ, ໝູ່ (friend), ຫຼິ້ນ, ມື້, ອາທິດ, ຊົ່ວໂມງ, ນາທີ, ໂມງ.
- Style of the Ministry's textbooks: short, warm. Instructions: "ຈົ່ງຄິດໄລ່…", "ຈົ່ງຊອກຫາ…", "ຈົ່ງຕື່ມ…", "ມາ…ນຳກັນ". Questions: "…ມີຈັກໜ່ວຍ?", "…ເທົ່າໃດ?" Address the pupil as "ນ້ອງ" only when
  needed; the friends speak as "ຂ້ອຍ / ເຈົ້າ / ພວກເຮົາ". Adult notes: "ພໍ່ແມ່ ແລະ ຄູ". Use the right classifier: ໜ່ວຍ (fruit, round things), ໂຕ (animals), ຄົນ, ຫົວ (books), ໃບ (sheets, notes, tickets),
  ຄັນ (vehicles), ລຳ (boats), ຕົ້ນ (trees), ຫຼັງ (houses), ກ້ອນ, ອັນ, ຖົງ, ກະຕ່າ, ຈອກ, ຖ້ວຍ (bowls), ເທື່ອ (times). No spaces between words; spaces between phrases, around numbers and " ແລະ ". End full sentences with ".".
- **Numbers the way Lao textbooks print them**: decimal **comma** (`2.5` → `2,5`), thousands grouped with a no-break space U+00A0 (`35,000` → `35 000`; `1,000` → `1 000`).
  Keep Western digits 0–9. Do not touch numbers inside `[[…]]` or `{…}`.
- Keep **exactly**: `{0}`, `{f:0,1}`, `{m:0,1,2}`, `[[f:3/4]]`, `[[m:1 3/4]]`, `[[r:0.1(6)]]`, `**bold**` pairs, every HTML tag and attribute, symbols, and unit symbols (cm, m, km, kg, g, l, ml, km/h).
- A hint stays a hint, an option stays short. A `kind: 'text'` answer that is an English word also needs the Lao word(s) in the JS `answer` array (e.g. `['even', 'ຄູ່', 'ຈຳນວນຄູ່']`); remove Vietnamese ones.
- **Maths words (terms marked * are read from the Ministry's textbooks; use exactly these):**
  ຈຳນວນ number · ຕົວເລກ digit · ຈຳນວນຖ້ວນ* whole number · ຫຼັກໜ່ວຍ, ຫຼັກສິບ, ຫຼັກຮ້ອຍ, ຫຼັກພັນ, ຫຼັກໝື່ນ, ຫຼັກແສນ, ຫຼັກລ້ານ places · ຈຳນວນຄູ່* even · ຈຳນວນຄີກ* odd ·
  ການບວກ, ຜົນບວກ* sum · ການລົບ, ຜົນລົບ* difference · ການບວກມີຈື່* carrying · ການລົບມີຢືມ* borrowing · ການຄູນ, ຜົນຄູນ* product · ການຫານ, ຜົນຫານ* quotient · ຕົວຕັ້ງຫານ* dividend ·
  ຕົວຫານ* divisor · ຕົວເສດ* remainder · ຫານຂາດ* divides exactly · ສູດຄູນ* times table · ປະໂຫຍກສັນຍະລັກ* number sentence · ທະວີຄູນ* multiple · ອຸປະຄູນ* factor · ທະວີຄູນຮ່ວມໜ້ອຍສຸດ* LCM · ອຸປະຄູນຮ່ວມຫຼາຍສຸດ* HCF ·
  ຈຳນວນມູນ* prime number · ຈຳນວນປະກອບ composite · ເລກສ່ວນ* fraction · ພູດ* numerator · ພາກ denominator · ເລກສ່ວນເກີນ* improper · ເລກສ່ວນປະສົມ* mixed number · ຄັດຈ້ອນ* simplify · ຈຳນວນປີ້ນ* reciprocal ·
  ຈຳນວນທົດສະນິຍົມ* decimal · ຈຳນວນທົດສະນິຍົມຊໍ້າ recurring decimal · ຈຳນວນໂດຍປະມານ* approximate number · ຄາດຄະເນ* estimate · ປັດ round · ສ່ວນຮ້ອຍ* percent · ອັດຕາສ່ວນ* ratio · ອັດຕາສ່ວນພົວພັນ* proportion · ຄ່າສະເລ່ຍ* average ·
  ຄວາມໄວ* speed · ໄລຍະທາງ* distance · ເວລາ time · ຄວາມຍາວ* length · ລວງຍາວ / ລວງກວ້າງ / ລວງສູງ* length/width/height · ນ້ຳໜັກ* weight, mass · ເນື້ອທີ່* area · ບໍລິມາດ* volume, capacity · ລວງຮອບ* perimeter, circumference · ຫົວໜ່ວຍ* unit ·
  ຂ້າງ* side · ຈອມ* vertex · ໜ້າ face · ແຄມ edge (of a solid) · ພື້ນ* base · ມຸມ* angle · ມຸມສາກ* right angle · ມຸມແຫຼມ acute · ມຸມປ້ານ obtuse · ອົງສາ* degree · ຕັ້ງສາກ* perpendicular · ຂະໜານ* parallel · ເສັ້ນເນັ່ງຈອມ* diagonal ·
  ຮູບຈະຕຸລັດ square · ຮູບສີ່ແຈສາກ* rectangle · ຮູບສີ່ແຈ* quadrilateral · ຮູບສາມແຈ* triangle · ຮູບສີ່ແຈຂ້າງຂະໜານ* parallelogram · ຮູບດອກຈັນ* rhombus · ຮູບຄາງໝູ* trapezium · ຮູບຫຼາຍແຈ* polygon · ວົງມົນ* circle · ໃຈກາງ centre · ລັດສະໝີ* radius · ເສັ້ນຜ່າກາງ diameter ·
  ຮູບກ້ອນສາກ* cube · ຮູບກັບສາກ* cuboid · ຮູບທໍ່ກົມ* cylinder · ຮູບຈວຍ cone · ຮູບທາດ pyramid · ໜ່ວຍມົນ* sphere · ຮູບກ້ອນ* solid · ເຄິ່ງຄືກັນ* symmetric · ເສັ້ນສະແດງຈຳນວນ* number line · ຕາຕະລາງ* table · ກຣາບເສົາ* bar chart · ກຣາບເສັ້ນ* line graph · ກຣາບວົງມົນ* pie chart ·
  ແບບແຜນ pattern · ແຜນວາດແທ່ງ bar model · ຄິດຍ້ອນກັບ work backwards · ການສົມມຸດ supposition · ລອງ ແລະ ກວດ guess and check · ແຜນວາດເວັນ Venn diagram · ກໍລະນີຮ້າຍສຸດ worst case · ຫຼັກການຮັງນົກກາງແກ pigeonhole principle · ຈຳນວນລົບ negative number · ເລກກຳລັງ power · ສົມຜົນ equation · ອະສົມຜົນ inequality ·
  ໂອກາດ chance · ແນ່ນອນ certain · ເປັນໄປບໍ່ໄດ້ impossible · ນ້ອຍກວ່າ / ໃຫຍ່ກວ່າ / ເທົ່າກັບ < > =.
- Site words: Let's Explore ມາສຳຫຼວດນຳກັນ · Remember ຈື່ໄວ້ · Practise ຝຶກຫັດ · Challenge Zone ເຂດທ້າທາຍ · Maths in Life ຄະນິດສາດໃນຊີວິດ · Maths Story ນິທານຄະນິດສາດ · Topic ບົດ · Unit ໝວດ · star ດາວ.
- Places: ວຽງຈັນ, ຫຼວງພະບາງ, ວັງວຽງ, ໂພນສະຫວັນ, ຊຽງຂວາງ, ທົ່ງໄຫຫີນ, ສະຫວັນນະເຂດ, ທ່າແຂກ, ປາກເຊ, ຈຳປາສັກ, ປາກຊ່ອງ, ພູພຽງບໍລະເວນ, ສີພັນດອນ, ຫຼວງນ້ຳທາ, ຜົ້ງສາລີ, ຊຳເໜືອ, ໄຊຍະບູລີ, ບໍ່ແຕນ, ແມ່ນ້ຳຂອງ, ປະຕູໄຊ, ພູສີ, ນ້ຳຕົກຕາດກວາງຊີ.

## 4. Check, then report
- `node tests.mjs`: no FAIL for your topics (others may be mid-edit; ignore theirs).
- Verify script for your unit (`tools/verify/unitN.py`; `tools/verify/pN/…`): run it; if you changed a number, change the script so that it **recomputes** the new answer. Files under `pN/` may be shared: change only your
  topics' lines, with small exact edits after re-reading.
- `grep -nP "[ăâđơưĂĐƠƯạảấầẩẫậắằẳẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹ]" <files>` prints nothing, and `grep -niE "vietnam|hanoi|gdpt|t[eế]t\b|metro|dong\b|200,000 kip note|500,000 kip note|buffalo calf|sea\b|beach|singapore|malaysia" <files>` prints only what you mean to keep.
- Re-read all your Lao once as a Lao teacher would, and fix Thai-isms, wrong classifiers and unclear sentences.
- Do not edit `catalog.js`, `index.js`, `app.js`, `engine.js`, `art.js`, `i18n.js`, `draw.js`, css or others' files. Do not run git. `build.mjs` only with `--check`.

## 5. Lao mathematics textbooks (Ministry of Education and Sports, 2017–2022), units by grade
- **Grade 1:** comparing amounts; numbers 0–10; ordinals; splitting a number; adding; subtracting; numbers above 10; clock (o'clock, half past); shapes around us; three-number sums; comparing length; adding with
  carrying (within 20); comparing capacity; subtracting with borrowing; comparing width; shapes (cont.); numbers above 20 (to about 100); **Lao numerals ໐–໙**.
- **Grade 2:** showing data; adding and subtracting 2-digit numbers; units of length (cm, mm; later m); 3-digit numbers (to 1,000); word problems; clocks and calendars; units of capacity (l, dl, ml); adding and subtracting (cont.); triangles and quadrilaterals; multiplication tables; banknotes.
- **Grade 3:** multiplication; time and duration; division (and with remainders); circles and spheres; adding and subtracting large numbers (to 10,000); length (km); written multiplication; weight (g, kg); triangles; written division; comparing by "how many times"; decimals (tenths); bar charts and tables; fractions; banknotes (kip).
- **Grade 4:** numbers beyond 10,000 (to millions); approximate numbers; line graphs; division; rules of calculation (brackets, order); size of angles; decimals; division (cont.); perpendicular and parallel lines, quadrilaterals; whole numbers, decimals and fractions; organising data; angles inside shapes; multiples and factors (LCM, HCF, prime numbers); fractions: equivalent, adding and subtracting; expressions with letters; two changing quantities and proportion; area (cm², m²); cubes and cuboids.
- **Grade 5:** whole numbers and decimals; multiplying and dividing decimals; volume of cuboids and cubes; congruent shapes; multiplying and dividing fractions; symmetric shapes; average; speed; area of quadrilaterals and triangles; polygons and circles (circumference, area, π ≈ 3,14); ratio; enlarging and reducing shapes; proportion and inverse proportion; percentages and graphs (bar, pie); solids (prisms, cylinders); measurement units.
- **M1 and later ("Beyond primary"):** negative numbers, powers, equations and inequalities, recurring decimals, cones. **Not in the primary books (Enrichment):** supposition (heads and legs), excess and shortage, work-rate, sum/difference-and-times bar models, permutations and combinations, Venn diagrams, pigeonhole and worst case, clock-hand angles, defined operations, route counting, magic squares and logic puzzles.
We read the units from the books' contents pages. A topic may be reused in another grade: when unsure, say "close to Grade N, Unit …".
