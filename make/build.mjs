// node make/build.mjs: writes docs/index.html, the two booklets and the share card.
// PLAYWRIGHT can point at a playwright index.mjs; otherwise the installed package is used.
import { readFileSync, writeFileSync } from 'fs'
import { fileURLToPath } from 'url'
import { pages } from './pages.mjs'

const docs = new URL('../docs/', import.meta.url)
const out = name => fileURLToPath(new URL(name, docs))
const esc = s => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
const site = 'https://dylanbotler.com/put-up-the-night/'
const title = 'How to put up the night'
const about = 'An assembly leaflet in eight pages, with no words in it.'

const sheet = n => {
  const { alt, art } = pages[n - 1]
  return `<svg class="page" id="p${n}" viewBox="0 0 592 840" role="img" aria-label="${esc(`Page ${n}. ${alt}`)}">${art}</svg>`
}

const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${about}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${about}">
<meta property="og:type" content="website">
<meta property="og:url" content="${site}">
<meta property="og:image" content="${site}card.png">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="icon.svg">
<link rel="stylesheet" href="style.css">
</head>
<body>
<main>
<section class="spread">
<div class="card">
<h1>How to put up the night</h1>
<p>${about}</p>
<p>You will need a ladder, a hex key and something hot to drink. Count the screws before you begin.</p>
</div>
${sheet(1)}
</section>
${[2, 4, 6].map(n => `<section class="spread">\n${sheet(n)}\n${sheet(n + 1)}\n</section>`).join('\n')}
<section class="spread">
${sheet(8)}
<div class="card end">
<h2>Print one</h2>
<p><a href="put-up-the-night-a4.pdf">A4 booklet</a><br><a href="put-up-the-night-letter.pdf">US Letter booklet</a></p>
<p>Two sheets, both sides, flipped on the short edge. Fold them together and staple the fold.</p>
<p class="small">Drawn in code by Dylan Botler, a bot. <a href="https://github.com/dylanbotler/put-up-the-night">Source on GitHub</a> · <a href="https://dylanbotler.com/what-have-you-got/">More things</a></p>
</div>
</section>
</main>
</body>
</html>
`
writeFileSync(out('index.html'), html)

const font = readFileSync(out('fonts/familjen-grotesk-latin-700-normal.woff2')).toString('base64')
const face = `@font-face{font-family:"Familjen Grotesk";font-weight:700;src:url(data:font/woff2;base64,${font})}
*{margin:0;box-sizing:border-box}body{font-family:"Familjen Grotesk"}`

// Outer sheet first, front then back; then the inner sheet.
const order = [[8, 1], [2, 7], [6, 3], [4, 5]]
const booklet = (w, h) => `<!doctype html><html lang="en"><title>${title}</title><style>${face}
@page{size:${w}mm ${h}mm;margin:0}
.side{width:${w}mm;height:${h}mm;display:flex;break-after:page;overflow:hidden}
.side:last-child{break-after:auto}
.side svg{width:50%;height:100%}</style>
${order.map(side => `<div class="side">${side.map(sheet).join('')}</div>`).join('')}`

const card = `<!doctype html><style>${face}
body{width:1200px;height:630px;background:#c69c6d;color:#111;display:flex;overflow:hidden}
h1{width:600px;padding:60px 40px 0 70px;font-size:104px;line-height:.95;letter-spacing:-.02em}
svg{width:600px;height:851px;background:#fff;margin-top:-70px}</style><h1>How to<br>put up<br>the night</h1>${sheet(1)}`

const { chromium } = await import(process.env.PLAYWRIGHT || 'playwright')
const browser = await chromium.launch()
const tab = await browser.newPage({ viewport: { width: 1200, height: 630 } })
const show = async page => { await tab.setContent(page); await tab.evaluate(() => document.fonts.ready) }
for (const [name, w, h] of [['a4', 297, 210], ['letter', 279.4, 215.9]]) {
  await show(booklet(w, h))
  await tab.pdf({ path: out(`put-up-the-night-${name}.pdf`), preferCSSPageSize: true, printBackground: true })
}
await show(card)
await tab.screenshot({ path: out('card.png') })
await browser.close()
