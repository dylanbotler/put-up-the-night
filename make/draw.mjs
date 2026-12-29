// The drawing kit. Everything returns a string of SVG.
export const K = '#111', Y = '#ffc61a', G = '#d9d9d9'
export const STARS = 24, SCREWS = 3

const f = n => +n.toFixed(1)
export const at = (x, y, s, inside, rot = 0) =>
  `<g transform="translate(${f(x)} ${f(y)}) rotate(${rot}) scale(${s})">${inside}</g>`
export const path = (d, fill = '#fff', w = 3, more = '') =>
  `<path d="${d}" fill="${fill}" stroke="${K}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" ${more}/>`
export const circle = (x, y, r, fill = '#fff', w = 3) =>
  `<circle cx="${f(x)}" cy="${f(y)}" r="${r}" fill="${fill}" stroke="${K}" stroke-width="${w}"/>`
// a pipe: a fat black line with a thinner white one inside it
export const tube = (d, w = 12, fill = '#fff', line = 3) =>
  `<path d="${d}" fill="none" stroke="${K}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>` +
  `<path d="${d}" fill="none" stroke="${fill}" stroke-width="${w - line * 2}" stroke-linecap="round" stroke-linejoin="round"/>`
export const text = (x, y, size, t, anchor = 'start') =>
  `<text x="${x}" y="${y}" font-size="${size}" font-weight="700" text-anchor="${anchor}" fill="${K}">${t}</text>`
export const box = (x, y, w, h, r = 10, fill = '#fff', line = 3) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${K}" stroke-width="${line}"/>`
export const cross = (x, y, w, h) =>
  `<path d="M${x} ${y}L${x + w} ${y + h}M${x + w} ${y}L${x} ${y + h}" stroke="${K}" stroke-width="7" stroke-linecap="round"/>`

export function arrow(x1, y1, x2, y2, bend = 0, w = 7) {
  const mx = (x1 + x2) / 2 - (y2 - y1) * bend, my = (y1 + y2) / 2 + (x2 - x1) * bend
  const a = Math.atan2(y2 - my, x2 - mx), h = w * 2.6
  const bx = x2 - Math.cos(a) * h, by = y2 - Math.sin(a) * h
  const px = -Math.sin(a) * h * .75, py = Math.cos(a) * h * .75
  const d = `M${f(x1)} ${f(y1)}Q${f(mx)} ${f(my)} ${f(bx)} ${f(by)}`
  return `<path d="${d}" fill="none" stroke="#fff" stroke-width="${w + 7}"/>` +
    `<path d="${d}" fill="none" stroke="${K}" stroke-width="${w}"/>` +
    `<path d="M${f(x2)} ${f(y2)}L${f(bx + px)} ${f(by + py)}L${f(bx - px)} ${f(by - py)}Z" fill="${K}" stroke="#fff" stroke-width="2.5" paint-order="stroke"/>`
}

const starD = (r, inner = .45) => 'M' + [...Array(10)].map((_, i) => {
  const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * inner : r
  return `${f(Math.cos(a) * q)} ${f(Math.sin(a) * q)}`
}).join('L') + 'Z'
export const star = (x, y, r, w = 0, rot = 0) =>
  `<path class="star" d="${starD(r)}" transform="translate(${f(x)} ${f(y)}) rotate(${rot})" fill="#fff" ` +
  (w ? `stroke="${K}" stroke-width="${w}" stroke-linejoin="round"/>` : '/>')
// a star from the side, with its peg
export const starPeg = (x, y, s, rot = 0) => at(x, y, s,
  path('M10 -5H44V5H10Z', '#fff', 3) + path(starD(30), '#fff', 3.5, 'transform="scale(.62 1)"'), rot)

export function screw(x, y, s = 1, rot = 0) {
  let t = ''
  for (let i = 14; i < 38; i += 5) t += `M${i} 5L${i + 4} -5`
  return `<g class="screw">` + at(x, y, s, path('M0 -11H4L11 -4.5H38L47 0L38 4.5H11L4 11H0Z', Y, 2.6) + path(t, 'none', 2), rot) + '</g>'
}
export const hexKey = (x, y, s = 1, rot = 0) => at(x, y, s, tube('M0 0V-22Q0 -30 8 -30H70', 11), rot)

// holes: three of them, true means there's a screw in it
export function moon(x, y, r, holes = [false, false, false], rot = 0) {
  let g = circle(0, 0, r, Y, 3.5)
  for (const [a, b, c] of [[.3, -.42, .17], [-.42, .22, .22], [.42, .28, .12]])
    g += `<circle cx="${f(a * r)}" cy="${f(b * r)}" r="${f(c * r)}" fill="none" stroke="${K}" stroke-width="2"/>`
  holes.forEach((full, i) => {
    const a = [-2.55, -.6, 1.57][i], hx = Math.cos(a) * r * .74, hy = Math.sin(a) * r * .74
    g += full
      ? `<g class="screwed">` + circle(hx, hy, r * .13 + 1, '#fff', 2.2) + `<circle cx="${f(hx)}" cy="${f(hy)}" r="${f(r * .05)}" fill="${K}"/></g>`
      : `<circle cx="${f(hx)}" cy="${f(hy)}" r="${f(r * .1)}" fill="${K}"/>`
  })
  return at(x, y, 1, g, rot)
}
export function sun(x, y, r) {
  let d = ''
  for (let i = 0; i < 16; i++) {
    const a = i * Math.PI / 8, p = q => `${f(x + Math.cos(a) * r * q)} ${f(y + Math.sin(a) * r * q)}`
    d += `M${p(1.25)}L${p(i % 2 ? 1.5 : 1.7)}`
  }
  return path(d, 'none', 4) + circle(x, y, r, Y, 3.5)
}

// The night stands on a floor seen from the front left.
// across x, up h, towards you z
export const p = (x, h, z = 0) => [.94 * x + .5 * z, -h - .2 * x + .35 * z]
const L = pts => 'M' + pts.map(q => f(q[0]) + ' ' + f(q[1])).join('L')
export const onSheet = inside => `<g transform="matrix(.94 -.2 0 1 0 -300)">${inside}</g>`

export const starAt = [
  [38, 40, 9], [84, 26, 6], [70, 84, 7], [128, 52, 10], [172, 30, 6], [32, 122, 6], [106, 112, 6], [156, 92, 7],
  [196, 62, 5], [58, 160, 9], [138, 146, 9], [190, 130, 6], [96, 188, 6], [170, 186, 8], [34, 206, 6], [138, 214, 5],
  [312, 36, 8], [332, 84, 6], [296, 78, 5], [318, 128, 10], [294, 166, 6], [334, 180, 6], [306, 208, 8], [336, 226, 5]]
if (starAt.length !== STARS) throw Error(`the leaflet promises ${STARS} stars`)

const hill = x => 50 + 16 * Math.sin(x / 42 + 2.4) + 9 * Math.sin(x / 19)
export function hills(z = 32) {
  const top = []
  for (let x = -14; x <= 374; x += 6) top.push(p(x, hill(x), z))
  const [hx, hy] = p(70, hill(70) - 5, z)
  const house = `<g transform="matrix(.94 -.2 0 1 ${f(hx)} ${f(hy)})">` +
    path('M0 0V-24L17 -40L34 -24V0Z') + path('M12 -8V-20H22V-8Z', Y, 2.5) + '</g>'
  return house + path(L([p(-14, 0, z), ...top, p(374, 0, z)]) + 'Z', '#fff', 3.5) +
    path(L([p(374, 0, z), p(374, hill(374), z), p(380, hill(374), z - 7), p(380, 0, z - 7)]) + 'Z', '#fff', 3)
}
export function frame() {
  const foot = x => tube(L([p(x, 0, -34), p(x, 0, 46)]), 14)
  const pole = x => tube(L([p(x, 4), p(x, 296)]), 12)
  return foot(360) + pole(360) + foot(0) + pole(0)
}
// the dark, still mostly on its roll when len is small
export function roll(lift = 0, len = 0) {
  const w = 34 - len / 270 * 14, a = p(6, 300 + lift), b = p(354, 300 + lift)
  const [ex, ey] = a, r = w / 2
  return tube(L([p(-14, 300 + lift), p(374, 300 + lift)]), 10) +
    `<path d="${L([a, b])}" stroke="${K}" stroke-width="${f(w)}"/>` +
    `<ellipse cx="${f(ex)}" cy="${f(ey)}" rx="${f(r * .55)}" ry="${f(r)}" fill="#fff" stroke="${K}" stroke-width="3"/>` +
    `<ellipse cx="${f(ex)}" cy="${f(ey)}" rx="${f(r * .25)}" ry="${f(r * .5)}" fill="none" stroke="${K}" stroke-width="2.5"/>`
}
export function night({ len = 270, stars = STARS, moon: m = '', hillZ = 32, hasHills = true, on = '' } = {}) {
  let sheet = ''
  if (len) {
    sheet = onSheet(`<rect x="14" y="0" width="332" height="${len}" fill="${K}"/>` +
      starAt.slice(0, stars).map(([x, y, r], i) => star(x, y, r, 0, i * 17 % 40 - 20)).join('') + m) +
      tube(L([p(12, 300 - len), p(348, 300 - len)]), 11)
  }
  return frame() + sheet + roll(0, len) + on + (hasHills ? hills(hillZ) : '')
}

// feet at x, y. hands reach for places on the page
export function person({ x, y, s = 1, d = 1, hands = [], mouth = 'smile', eyes = 'open', look = 0, scratching = false }) {
  const hand = h => [(h[0] - x) / (s * d), (h[1] - y) / s]
  const arm = (sx, h) => {
    const [a, b] = h ? hand(h) : [sx * 1.9, -62]
    const cx = (sx + a) / 2 + (h ? 0 : sx * .5), cy = (-102 + b) / 2 + 12
    return tube(`M${sx} -102Q${f(cx)} ${f(cy)} ${f(a)} ${f(b)}`, 15) + circle(a, b, 7.5)
  }
  const mouths = {
    smile: 'M8 -127Q15 -119 23 -127', sad: 'M8 -121Q15 -129 23 -121', flat: 'M9 -124H21',
    oh: 'M12 -124a4 5 0 1 0 8 0a4 5 0 1 0 -8 0'
  }
  const g = arm(16, hands[1]) + tube('M-13 -44V-7', 15) + tube('M13 -44V-7', 15) +
    path('M-22 0Q-22 -11 -11 -11Q2 -11 3 0Z') + path('M4 0Q4 -11 15 -11Q29 -11 30 0Z') +
    path('M-19 -112C-29 -82 -34 -62 -37 -37Q0 -27 37 -37C33 -62 28 -84 19 -112Q0 -120 -19 -112Z', '#fff', 3.5) +
    path('M4 -96V-88M5 -78V-70', 'none', 3) + (scratching ? '' : arm(-14, hands[0])) +
    at(2, -138, 1, head(eyes) + path(mouths[mouth], 'none', 3, 'transform="translate(-2 138)"'), look) + (scratching ? arm(-14, hands[0]) : '')
  return `<g transform="translate(${f(x)} ${f(y)}) scale(${s * d} ${s})">${g}</g>`
}
export const head = eyes => circle(0, 0, 26, '#fff', 3.5) + path('M25 -5Q36 -2 25 5', '#fff', 3) +
  (eyes === 'open' ? `<circle cx="7" cy="-3" r="3.2" fill="${K}"/><circle cx="18" cy="-3" r="3.2" fill="${K}"/>`
    : path('M2 -3Q6 1 10 -3M15 -3Q18 1 22 -3', 'none', 2.6)) +
  path('M27 -14C24 -46 -12 -60 -38 -38C-52 -26 -56 -10 -54 4C-46 -8 -38 -15 -25 -13Z', G, 3) +
  circle(-54, 9, 7.5) + tube('M-24 -12Q2 -21 26 -13', 13)

export function owl({ x, y, s = 1, eyes = 'open', look = [0, 0], hasScrew = false }) {
  let g = path('M-9 0V6M-4 0V6M4 0V6M9 0V6', 'none', 3) +
    path('M-21 -52L-25 -75L-6 -63M21 -52L25 -75L6 -63', '#fff', 3) +
    path('M0 -65C25 -65 30 -38 28 -23C26 -5 12 0 0 0C-12 0 -26 -5 -28 -23C-30 -38 -25 -65 0 -65Z', '#fff', 3.5) +
    path('M-8 -21q4 5 8 0q4 5 8 0M-4 -12q4 5 8 0', 'none', 2.4) +
    path('M-27 -32C-15 -26 -14 -12 -20 -5M27 -32C15 -26 14 -12 20 -5', 'none', 3)
  for (const e of [-11, 11]) g += circle(e, -45, 10.5, '#fff', 3) + (eyes === 'open'
    ? `<circle cx="${e + look[0] * 5}" cy="${-45 + look[1] * 5}" r="4.6" fill="${K}"/>` : path(`M${e - 10} -45Q${e} -38 ${e + 10} -45`, 'none', 3))
  g += path('M-4 -38H4L0 -29Z', K, 2)
  if (hasScrew) g += screw(-52, -25, 1.2, -6)
  return at(x, y, s, g)
}

export function ladder(x, y, h, s = 1) {
  let g = tube(`M34 ${-h}L78 0`, 9) + tube(`M20 ${-h}L-4 0`, 10) + tube(`M52 ${-h}L46 0`, 10)
  for (let i = 1; i * 32 < h; i++) {
    const t = i * 32 / h
    g += tube(`M${f(-4 + 24 * t)} ${-i * 32}H${f(46 + 6 * t)}`, 9)
  }
  return at(x, y, s, g + box(14, -h - 7, 46, 11, 3))
}
