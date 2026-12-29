// Eight A5 pages, 592 by 840. No words, only numbers.
import {
  K, Y, STARS, SCREWS, at, path, circle, tube, text, box, cross, arrow, star, starPeg, screw, hexKey,
  moon, sun, p, night, frame, roll, hills, person, head, owl, ladder, starAt
} from './draw.mjs'

const N = (x, y, s, o) => at(x, y, s, night(o))
const dash = d => `<path d="${d}" fill="none" stroke="${K}" stroke-width="2.5" stroke-dasharray="7 7"/>`
const step = (n, y) => text(34, y + 66, 64, n)
const rule = y => `<path d="M34 ${y}H558" stroke="${K}" stroke-width="3"/>`
const floor = (x, y, w) => `<path d="M${x} ${y}h${w}" stroke="${K}" stroke-width="3" stroke-linecap="round"/>`

const carton = (x, y, s) => at(x, y, s,
  path('M0 0V-150L18 -160H128V-10L110 0Z') + path('M0 -150H110V0M110 -150L128 -160', 'none') +
  path('M68 -108A34 34 0 1 0 68 -46A28 28 0 1 1 68 -108Z', Y))
const bag = (x, y, s, inside = '') => at(x, y, s, inside +
  path('M-44 6V-92H44V6Q0 14 -44 6Z', 'none', 2.5) + path('M-44 -92L-38 -99L-32 -92L-26 -99L-20 -92L-14 -99L-8 -92L-2 -99L4 -92L10 -99L16 -92L22 -99L28 -92L34 -99L40 -92L44 -97', 'none', 2.5) +
  path('M-36 -72V-38M30 -80L36 -70', 'none', 2))
const tornBag = (x, y, s) => at(x, y, s, path('M-44 6L-40 -34L-24 -24L-10 -44L6 -26L22 -46L30 -28L42 -38L44 6Q0 14 -44 6Z', '#fff', 2.5))
const rollInHands = (x, y) => `<path d="M${x - 50} ${y}H${x + 50}" stroke="${K}" stroke-width="26"/>` +
  `<ellipse cx="${x - 50}" cy="${y}" rx="7" ry="13" fill="#fff" stroke="${K}" stroke-width="3"/>` + circle(x - 26, y + 9, 8) + circle(x + 30, y + 9, 8)

const M = { x: 245, y: 76, r: 36 }
const hung = (drop, rot, holes = [false, true, true]) => moon(M.x, M.y + drop, M.r, holes, rot)

export const pages = []
const page = (alt, ...art) => pages.push({ alt, art: art.join('') })

page('Cover. The finished night: a stand like a photographer’s backdrop, with a sheet of dark hanging from a roller, 24 stars, a round yellow moon held by three screws, a strip of cardboard hills in front and an owl on the top rail.',
  N(78, 640, 1.22, { moon: hung(0, 0, [true, true, true]), on: at(...p(318, 312), .8, owl({ x: 0, y: 0 })) }))

{
  const F = (x, y) => box(x, y, 252, 262, 14)
  page('Before you start. Crossed out: one person alone with the box, looking sad. Correct: the same person with an owl, both happy. Crossed out: holding the roll of dark with the sun high. Correct: holding it as the sun goes down. You will need a stepladder, a hex key and a hot drink.',
    F(34, 34), carton(150, 280, .95), person({ x: 100, y: 282, s: .98, mouth: 'sad', look: 8 }), cross(48, 48, 224, 234),
    F(306, 34), carton(420, 280, .95), person({ x: 372, y: 282, s: .98 }), owl({ x: 478, y: 122, s: .9, look: [-.7, .3] }),
    F(34, 316), sun(232, 372, 24), floor(34, 564, 252), person({ x: 130, y: 564, s: .98, mouth: 'sad', hands: [[112, 480], [178, 480]] }), rollInHands(146, 480), cross(48, 330, 224, 234),
    F(306, 316), sun(500, 520, 28), box(307.5, 520, 249, 56, 12, '#fff', 0), floor(308, 520, 248),
    person({ x: 382, y: 564, s: .98, hands: [[364, 480], [430, 480]] }), rollInHands(398, 480),
    ladder(76, 800, 158), hexKey(250, 770, 1.3), at(450, 796, 1,
      path('M56 -62Q96 -66 92 -38Q88 -14 50 -16', 'none', 9) + path('M-4 -74H64L58 0H2Z', '#fff', 3.5) + path('M14 -90q-8 -12 0 -22t0 -20M40 -90q-8 -12 0 -22t0 -20', 'none', 3)))
}
{
  const cell = (i, n, art) => {
    const x = 34 + (i % 2) * 272, y = 34 + (i >> 1) * 194
    return box(x, y, 252, 180, 14) + text(x + 16, y + 40, 30, n + 'x') + at(x, y, 1, art)
  }
  let pile = ''
  for (let i = 0; i < STARS; i++) pile += star(66 + (i % 6) * 29 + (i >> 1) % 2 * 5, 62 + (i / 6 | 0) * 28 + (i % 3) * 3, 12, 2.6, i * 47 % 72)
  page('The parts. One roll of dark, two feet, two poles, one strip of hills, one moon with three holes in it, 24 stars, three screws, and one owl, sealed in a plastic bag.',
    cell(0, 1, at(36, 350, .56, roll(120))),
    cell(1, 2, tube('M70 126L150 66', 16) + tube('M118 150L198 90', 16)),
    cell(2, 2, tube('M80 146L190 40', 13) + tube('M108 160L218 54', 13)),
    cell(3, 1, at(28, 146, .54, hills(0))),
    cell(4, 1, moon(140, 94, 62)),
    cell(5, STARS, pile),
    cell(6, SCREWS, screw(88, 62, 1.8) + screw(104, 100, 1.8) + screw(88, 138, 1.8)),
    cell(7, 1, bag(130, 152, 1.18, owl({ x: 0, y: -2, s: 1.05 }))))
}

page('Step 1. Stand the poles on the feet and lower the roll of dark on top. The owl watches from inside its bag. Step 2. The person pulls the dark down like a blind. The owl has got out of the bag.',
  step(1, 24), at(178, 388, .82, frame() + roll(62)),
  arrow(146, 104, 146, 158), arrow(496, 44, 496, 98), bag(86, 380, .95, owl({ x: 0, y: -2, s: 1.05, look: [.8, -.3] })),
  rule(420), step(2, 432),
  N(190, 790, .84, { len: 150, stars: 0, hasHills: false }), arrow(500, 600, 500, 712),
  person({ x: 300, y: 812, s: .98, look: -10, hands: [[282, 645], [352, 632]] }),
  tornBag(66, 800, .9), owl({ x: 136, y: 802, look: [.8, -.5] }))

page('Step 3. Slide the hills in front. Step 4. Up the ladder, press in all 24 stars. The owl keeps an eye on things.',
  step(3, 24), at(170, 350, .76, night({ stars: 0, hillZ: 130 })),
  arrow(330, 412, 290, 384, 0, 6), arrow(552, 352, 512, 324, 0, 6), owl({ x: 82, y: 388, look: [.8, 0] }),
  rule(420), step(4, 432),
  N(166, 790, .84, { stars: 16 }),
  box(34, 530, 104, 112, 14), starPeg(64, 608, .9, -20), text(48, 562, 26, STARS + 'x'),
  ladder(446, 812, 160), person({ x: 484, y: 646, s: .86, d: -1, look: -8, hands: [[446, 562], [430, 520]] }),
  star(413, 512, 13, 2.6), owl({ x: 82, y: 808, look: [.8, -.6] }))

{
  const mx = 214, my = 176, r = 104
  const holes = [-2.55, -.6, 1.57].map(a => [mx + Math.cos(a) * r * .74, my + Math.sin(a) * r * .74])
  const out = holes.map(([x, y], i) => [x + [262, 150, 200][i], y + [-78, 2, 16][i]])
  page('Step 5. Fix the moon with three screws, turning the hex key. Up the ladder, the person is hard at work. At the bottom, the owl is holding one of them in its beak. The moon has only two in.',
    step(5, 24), moon(mx, my, r),
    ...holes.map(([x, y], i) => dash(`M${x} ${y}L${out[i][0] - 50} ${out[i][1]}`) + screw(out[i][0], out[i][1], 1.05, 180)),
    text(484, 146, 44, SCREWS + 'x'),
    hexKey(466, 306, 1.1), arrow(480, 330, 556, 300, .45, 6),
    N(136, 784, 1.02, { moon: hung(0, 0) }),
    ladder(462, 806, 196), person({ x: 502, y: 602, d: -1, look: -4, hands: [[404, 540], [410, 484]] }), hexKey(398, 490, .5, -60),
    owl({ x: 90, y: 802, s: 1.05, hasScrew: true, look: [-.9, -.2] }))
}

const bed = (x, y, s) => at(x, y, s,
  tube('M0 0V-104', 13) + tube('M318 0V-62', 13) + box(4, -46, 312, 26, 6) +
  path('M10 -46Q8 -72 44 -72Q86 -72 86 -46Z') + at(58, -78, .95, head('shut') + path('M8 11Q14 16 20 11', 'none', 3), -72) +
  path('M84 -46C84 -92 120 -100 160 -92C200 -84 236 -92 262 -86Q302 -80 304 -30H84Z', '#fff', 3.5) +
  path('M84 -46Q100 -58 104 -30M170 -92Q178 -70 168 -52M246 -88Q240 -72 250 -60', 'none', 2.6))
page('Step 6. All done. The person is asleep in bed under the finished night. The owl sits on the rail with the screw in its beak. The moon has begun to tip, and there is an empty hole in it.',
  step(6, 24), N(96, 560, 1.12, { moon: hung(5, 13) + `<path d="M224 119A43 43 0 0 1 208 103M219 128A53 53 0 0 1 198 106" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`,
    on: at(...p(92, 312), .82, owl({ x: 0, y: 0, hasScrew: true, look: [.9, .2] })) }),
  bed(136, 796, 1.12))

{
  const small = (i, drop, rot) => box(34 + i * 180, 34, 164, 178, 12) + N(46 + i * 180, 200, .39, {
    moon: hung(drop, rot), on: at(...p(92, 312), .95, owl({ x: 0, y: 0, hasScrew: true, look: [.9, .5] })) })
  let heap = ''
  for (let i = 0; i < STARS; i++) heap += star(196 + (i * 61 % 150), 768 + (i * 37 % 44), starAt[i][2] + 3, 2.4, i * 47 % 72)
  page('Later. In three small pictures the moon slides down the dark and behind the hills. Then it is morning: the dark has sprung back up on its roll, the sun shines through the empty frame, the stars and the moon are on the floor, and the person scratches their head. The owl is asleep on the rail, still holding the screw. An arrow leads back to step 1.',
    small(0, 34, 28), small(1, 84, 52), small(2, 142, 84),
    sun(292, 500, 58), at(104, 716, 1.05, night({ len: 0, on: at(...p(92, 317), .86, owl({ x: 0, y: 0, eyes: 'shut', hasScrew: true })) })),
    moon(98, 768, 40, [false, true, true], 100), heap,
    person({ x: 424, y: 812, s: 1.02, d: -1, mouth: 'flat', look: -6, scratching: true, hands: [[452, 628]] }),
    `<path d="M502 734A42 42 0 1 0 548 738" fill="none" stroke="${K}" stroke-width="6"/><path d="M534 722L562 726L546 748Z" fill="${K}"/>`, text(523, 790, 52, 1, 'middle'))
}

// the leaflet has to be right about itself
const count = (s, what) => s.split(what).length - 1
const must = (ok, what) => { if (!ok) throw Error('leaflet: ' + what) }
const art = i => pages[i - 1].art
must(count(art(3), 'class="screw"') === SCREWS && count(art(3), 'class="star"') === STARS, 'parts page is short')
for (const i of [1, 6, 7]) must(count(art(i), 'class="star"') === STARS, `page ${i} has the wrong number of stars`)
must(count(art(8), 'class="star"') === STARS * 4, 'page 8 has the wrong number of stars')
must(count(art(1), 'class="screwed"') === SCREWS, 'cover moon needs its screws')
must(count(art(7), 'class="screwed"') + count(art(7), 'class="screw"') === SCREWS, 'page 7 has lost a screw for good')
must(count(art(8), 'class="screwed"') + count(art(8), 'class="screw"') === SCREWS * 4, 'page 8 has lost a screw for good')
for (const { art } of pages) must(!/[A-Za-z]{2}/.test([...art.matchAll(/<text[^>]*>([^<]*)/g)].map(m => m[1]).join(' ')), 'there is a word in it')
