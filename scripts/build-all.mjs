// Builds the whole site into dist/:
//   dist/index.html              main page: tab bar + one card per class
//   dist/<class>/index.html      class home page: one card per deck
//   dist/<class>/<deck>/         each deck as a static Slidev site
//   dist/<class>/pptx/           PowerPoint copies for download
//
//   npm run build:all                          every class
//   CLASS=comp1600 npm run build:all           one class (and the main page)
//   CLASS=comp1600 DECK=week10-1 npm run build:all   one deck
// Run from inside a class folder, CLASS defaults to that class.
import { execSync } from 'node:child_process'
import { copyFileSync, existsSync, mkdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { listClasses, listDecks, pptxNames, readClass, readDeckTitle, root, selectedClassId } from './classes.mjs'

const output = join(root, 'dist')
const basePath = (process.env.BASE_PATH || '').replace(/^\/+|\/+$/g, '')
const prefix = basePath ? `/${basePath}` : ''
const site = readSite()
const allClasses = listClasses()
const classId = selectedClassId()
const selectedDeck = process.env.DECK?.trim()
if (selectedDeck && !classId)
  throw new Error('DECK needs a class: set CLASS too, or run the command from inside the class folder.')

// The build itself. It is called at the end of this file, once the page
// helpers and styles below are defined.
function main() {
  const targets = classId ? [readClass(classId)] : allClasses
  if (!classId)
    rmSync(output, { recursive: true, force: true })

  for (const cls of targets) {
    const names = selectedDeck ? [selectedDeck] : listDecks(cls)
    if (selectedDeck && !existsSync(join(cls.dir, 'lectures', selectedDeck, 'slides.md')))
      throw new Error(`Deck not found: classes/${cls.id}/lectures/${selectedDeck}`)
    const classOut = join(output, cls.id)
    if (!selectedDeck)
      rmSync(classOut, { recursive: true, force: true })

    for (const name of names) {
      const entry = join(cls.dir, 'lectures', name, 'slides.md')
      console.log(`\n=== ${cls.id}/${name} ===`)
      execSync(
        `npx slidev build "${entry}" --base "${prefix}/${cls.id}/${name}/" --out "${join(classOut, name)}"`,
        { cwd: root, stdio: 'inherit' },
      )
    }
    // The class home page lists every deck, so it is written in full even when
    // only one deck was rebuilt.
    const files = pptxNames(cls)
    writeClassPage(cls, listDecks(cls).map(name => readDeck(cls, name, files.get(name))))
  }

  copyFonts()
  writeMainPage()
  writeFileSync(join(output, '.nojekyll'), '')
}

// site.json: the name in the top-left corner of the tab bar (brand), the main
// page's title, intro text and tabs. A tab is either a link,
// { "label": "Home", "href": "" } (relative to the site root), or the class
// menu, { "label": "Lectures", "menu": "classes" }.
function readSite() {
  const file = join(root, 'site.json')
  const info = existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : {}
  return {
    brand: info.brand || info.title || 'Lecture Slides',
    title: info.title || 'Lecture Slides',
    intro: info.intro || '',
    tabs: info.tabs || [{ label: 'Home', href: '' }, { label: 'Lectures', menu: 'classes' }],
  }
}

// What the class home page shows for one deck, taken from its slides.md:
// - title: "COMP 1600 – Topic" gives the card title (the part after the dash)
// - info:  the 2 to 3 sentence summary
// - picture: lectures/<deck>/public/cover.png, .jpg or .webp if present,
//   otherwise the drawing on the deck's cover slide
function readDeck(cls, name, pptxName) {
  const deckDir = join(cls.dir, 'lectures', name)
  const text = readFileSync(join(deckDir, 'slides.md'), 'utf8')
  const head = text.replace(/\r\n/g, '\n').match(/^---\n([\s\S]*?)\n---/)?.[1] ?? ''
  const { title, topic } = readDeckTitle(cls, name)
  const infoBlock = head.match(/^info:\s*\|\n((?:[ \t]+.*(?:\n|$))+)/m)?.[1]
  const info = infoBlock
    ? infoBlock.split('\n').map(l => l.trim()).filter(Boolean).join(' ')
    : (head.match(/^info:\s*(.+)$/m)?.[1].trim() ?? '')
  const photo = ['png', 'jpg', 'jpeg', 'webp']
    .map(ext => `cover.${ext}`)
    .find(file => existsSync(join(deckDir, 'public', file)))
  let art = text.match(/<div class="cover-art"[^>]*>[\s\S]*?(<svg[\s\S]*?<\/svg>)/)?.[1] ?? ''
  // Each drawing defines its own arrowhead; give it a unique id on this page.
  art = art.replace(/\bcover-arrow\b/g, `cover-arrow-${name}`)
  // PowerPoint copy made by `npm run export:pptx`, if there is one. It is
  // named after the topic (see pptxNames in classes.mjs).
  const pptxFile = join(cls.dir, 'powerpointslides', pptxName)
  const pptxSize = existsSync(pptxFile) ? statSync(pptxFile).size : 0
  const pptx = pptxSize > 0 ? { file: pptxFile, fileName: pptxName, mb: (pptxSize / 1e6).toFixed(1) } : null
  return { name, title, topic, info, photo, art, pptx }
}

function escape(text) {
  return String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
}

// "Introduction to Programming" -> "Introduction to <span>Programming</span>"
function accentLastWord(name) {
  const words = escape(name).split(' ')
  const last = words.pop()
  return words.length ? `${words.join(' ')} <span>${last}</span>` : `<span>${last}</span>`
}

// The pages use the same bundled fonts as the decks, so they work offline.
function copyFonts() {
  const fonts = join(output, 'fonts')
  mkdirSync(fonts, { recursive: true })
  const fontFiles = [
    ['@fontsource/lexend/files/lexend-latin-400-normal.woff2', 'lexend-400.woff2'],
    ['@fontsource/lexend/files/lexend-latin-600-normal.woff2', 'lexend-600.woff2'],
    ['@fontsource/lexend/files/lexend-latin-800-normal.woff2', 'lexend-800.woff2'],
    ['@fontsource/jetbrains-mono/files/jetbrains-mono-latin-700-normal.woff2', 'mono-700.woff2'],
  ]
  for (const [from, to] of fontFiles) {
    const source = join(root, 'node_modules', from)
    if (existsSync(source))
      copyFileSync(source, join(fonts, to))
  }
}

// The tab bar at the top of the main page and every class home page.
// `up` is the path from the page to the site root ("" or "../").
// `current` is the tab to mark as the current page.
function navBar(up, current) {
  const items = site.tabs.map((tab) => {
    if (tab.menu === 'classes') {
      const links = allClasses.map(cls => `
              <li><a href="${up}${cls.id}/"${current === cls.id ? ' aria-current="page"' : ''}>
                <span class="m-code">${escape(cls.code)}</span>
                <span class="m-name">${escape(cls.name)}</span>
              </a></li>`).join('')
      const isCurrent = allClasses.some(cls => cls.id === current)
      return `
          <li class="has-menu">
            <button type="button" class="tab${isCurrent ? ' current' : ''}" aria-expanded="false" aria-haspopup="true">
              ${escape(tab.label)} <span class="caret" aria-hidden="true">▾</span>
            </button>
            <ul class="menu">${links || '\n              <li class="m-empty">No classes yet</li>'}
            </ul>
          </li>`
    }
    const href = /^[a-z]+:|^\//i.test(tab.href || '') ? tab.href : `${up}${tab.href || ''}`
    const isCurrent = current === (tab.href || '')
    return `
          <li><a class="tab${isCurrent ? ' current' : ''}" href="${escape(href || './')}"${isCurrent ? ' aria-current="page"' : ''}>${escape(tab.label)}</a></li>`
  }).join('')
  return `
    <nav class="topbar" aria-label="Site">
      <div class="topbar-inner">
        <a class="brand" href="${up || './'}">${escape(site.brand)}</a>
        <ul class="tabs">${items}
        </ul>
      </div>
    </nav>`
}

// Hover opens the menu (CSS). This script also opens it on click or tap, for
// touch screens and keyboards, and closes it with Escape or a click outside.
const navScript = `
    <script>
      document.querySelectorAll('.has-menu').forEach(function (item) {
        var button = item.querySelector('button')
        function set(open) { item.classList.toggle('open', open); button.setAttribute('aria-expanded', String(open)) }
        button.addEventListener('click', function () { set(!item.classList.contains('open')) })
        item.addEventListener('mouseenter', function () { button.setAttribute('aria-expanded', 'true') })
        item.addEventListener('mouseleave', function () { set(false) })
        item.addEventListener('keydown', function (e) { if (e.key === 'Escape') { set(false); button.focus() } })
        document.addEventListener('click', function (e) { if (!item.contains(e.target)) set(false) })
      })
    </script>`

function page({ up, title, current, body }) {
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${escape(title)}</title>
    <link rel="icon" href="data:,">
    <style>
      @font-face { font-family: Lexend; font-weight: 400; src: url(${up}fonts/lexend-400.woff2) format("woff2"); }
      @font-face { font-family: Lexend; font-weight: 600; src: url(${up}fonts/lexend-600.woff2) format("woff2"); }
      @font-face { font-family: Lexend; font-weight: 800; src: url(${up}fonts/lexend-800.woff2) format("woff2"); }
      @font-face { font-family: "JetBrains Mono"; font-weight: 700; src: url(${up}fonts/mono-700.woff2) format("woff2"); }
${styles()}
    </style>
  </head>
  <body>${navBar(up, current)}
${body}${navScript}
  </body>
</html>
`
}

function writeMainPage() {
  const cards = allClasses.map((cls) => {
    const count = listDecks(cls).length
    return `
      <li>
        <div class="card class-card">
          <div class="text">
            <span class="pill">${escape(cls.code)}</span>
            <h2>${escape(cls.name)}</h2>
            <p>${escape(cls.description)}</p>
            <div class="links">
              <a class="open" href="./${cls.id}/" aria-label="Open the lectures: ${escape(cls.code)}, ${escape(cls.name)}">Open the lectures <span aria-hidden="true">→</span></a>
              <span class="count">${count} lecture${count === 1 ? '' : 's'}</span>
            </div>
          </div>
        </div>
      </li>`
  }).join('')
  const body = `    <header>
      <h1>${accentLastWord(site.title)}</h1>
      ${site.intro ? `<p>${escape(site.intro)}</p>` : ''}
    </header>
    <main>
      <ul class="grid">${cards || '\n        <li class="empty">No classes yet.</li>'}
      </ul>
    </main>`
  mkdirSync(output, { recursive: true })
  writeFileSync(join(output, 'index.html'), page({ up: '', title: site.title, current: '', body }))
}

function writeClassPage(cls, decks) {
  const classOut = join(output, cls.id)
  mkdirSync(classOut, { recursive: true })

  // PowerPoint copies go in dist/<class>/pptx/ so students can download them,
  // under the same topic-based names they have in powerpointslides/.
  const pptxDir = join(classOut, 'pptx')
  rmSync(pptxDir, { recursive: true, force: true })
  for (const deck of decks) {
    if (deck.pptx) {
      mkdirSync(pptxDir, { recursive: true })
      copyFileSync(deck.pptx.file, join(pptxDir, deck.pptx.fileName))
    }
  }

  // The whole card opens the slides (the "Open the slides" link covers it);
  // the download link sits above that cover so it can be clicked on its own.
  const cards = decks.map((deck) => {
    const picture = deck.photo
      ? `<img src="./${deck.name}/${deck.photo}" alt="">`
      : deck.art || '<div class="no-art"></div>'
    const download = deck.pptx
      ? `
            <a class="download" href="./pptx/${escape(deck.pptx.fileName)}" download="${escape(deck.pptx.fileName)}">
              <span aria-hidden="true">↓</span> Download PPTX <span class="size">(${deck.pptx.mb} MB)</span>
            </a>`
      : ''
    return `
      <li>
        <div class="card">
          <div class="picture" aria-hidden="true">${picture}</div>
          <div class="text">
            <h2>${escape(deck.topic)}</h2>
            <p>${escape(deck.info)}</p>
            <div class="links">
              <a class="open" href="./${deck.name}/" aria-label="Open the slides: ${escape(deck.topic)}">Open the slides <span aria-hidden="true">→</span></a>${download}
            </div>
          </div>
        </div>
      </li>`
  }).join('')

  const body = `    <header>
      <span class="pill">${escape(cls.code)}</span>
      <h1>${accentLastWord(cls.name)}</h1>
      <p>Interactive lecture slides. Choose a lecture to open it, and use the arrow keys to move through the slides.</p>
    </header>
    <main>
      <ul class="grid">${cards || '\n        <li class="empty">No lectures yet.</li>'}
      </ul>
    </main>`
  writeFileSync(join(classOut, 'index.html'), page({ up: '../', title: `${cls.code} · ${cls.name}`, current: cls.id, body }))
}

// Hoisted, so the build code above can use it.
function styles() {
  return `
      :root {
        --accent: #3730a3;
        --accent-soft: #eef2ff;
        --accent-2: #c2410c;
        --ink: #0f172a;
        --muted: #475569;
        --line: #e2e8f0;
      }
      * { box-sizing: border-box; }
      body {
        margin: 0;
        font-family: Lexend, system-ui, sans-serif;
        color: var(--ink);
        background:
          radial-gradient(circle at 1px 1px, #cbd5e1 1.2px, transparent 0) 0 0 / 26px 26px,
          #f8fafc;
      }

      /* Tab bar */
      .topbar {
        position: sticky;
        top: 0;
        z-index: 50;
        background: rgba(255, 255, 255, .92);
        backdrop-filter: blur(8px);
        border-bottom: 1px solid var(--line);
      }
      .topbar-inner {
        max-width: 1160px;
        margin: 0 auto;
        padding: 0 24px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 16px;
        min-height: 64px;
      }
      .brand { font-weight: 800; font-size: 19px; color: var(--ink); text-decoration: none; letter-spacing: -.01em; }
      .tabs { list-style: none; margin: 0; padding: 0; display: flex; gap: 4px; }
      .tabs > li { position: relative; }
      .tab {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        height: 64px;
        padding: 0 16px;
        border: 0;
        border-bottom: 3px solid transparent;
        background: none;
        color: var(--muted);
        font: inherit;
        font-size: 17px;
        font-weight: 600;
        text-decoration: none;
        cursor: pointer;
      }
      .tab:hover, .has-menu:hover > .tab, .has-menu.open > .tab { color: var(--accent); }
      .tab.current { color: var(--accent); border-bottom-color: var(--accent); }
      .tab:focus-visible { outline: 3px solid var(--accent-2); outline-offset: -3px; border-radius: 6px; }
      .caret { font-size: 13px; transition: transform .2s ease; }
      .has-menu:hover .caret, .has-menu.open .caret { transform: rotate(180deg); }
      .menu {
        list-style: none;
        margin: 0;
        padding: 8px;
        position: absolute;
        right: 0;
        top: 100%;
        min-width: 300px;
        background: #fff;
        border: 1px solid var(--line);
        border-radius: 14px;
        box-shadow: 0 18px 40px rgba(15, 23, 42, .14);
        opacity: 0;
        visibility: hidden;
        transform: translateY(-10px);
        transition: opacity .2s ease, transform .2s ease, visibility 0s linear .2s;
      }
      .has-menu:hover .menu, .has-menu:focus-within .menu, .has-menu.open .menu {
        opacity: 1;
        visibility: visible;
        transform: translateY(0);
        transition: opacity .2s ease, transform .2s ease, visibility 0s;
      }
      .menu a {
        display: flex;
        flex-direction: column;
        gap: 2px;
        padding: 10px 14px;
        border-radius: 10px;
        color: var(--ink);
        text-decoration: none;
      }
      .menu a:hover, .menu a:focus-visible { background: var(--accent-soft); outline: none; }
      .menu a[aria-current="page"] { background: var(--accent-soft); }
      .m-code { font-size: 13px; font-weight: 600; letter-spacing: .05em; color: var(--accent-2); }
      .m-name { font-size: 17px; font-weight: 600; }
      .m-empty { padding: 10px 14px; color: var(--muted); }

      header {
        max-width: 1160px;
        margin: 0 auto;
        padding: 56px 24px 32px;
      }
      .pill {
        display: inline-block;
        align-self: flex-start;
        padding: 4px 16px;
        border-radius: 999px;
        background: var(--accent);
        color: #fff;
        font-size: 15px;
        font-weight: 600;
        letter-spacing: .04em;
      }
      h1 {
        margin: 18px 0 10px;
        font-size: clamp(34px, 5vw, 52px);
        line-height: 1.1;
        font-weight: 800;
        letter-spacing: -.02em;
      }
      h1 span { color: var(--accent); }
      header p { margin: 0; font-size: 19px; color: var(--muted); max-width: 640px; line-height: 1.5; }
      main { max-width: 1160px; margin: 0 auto; padding: 8px 24px 72px; }
      ul.grid {
        list-style: none;
        margin: 0;
        padding: 0;
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
        gap: 24px;
      }
      .empty { color: var(--muted); font-size: 18px; }
      .card {
        position: relative;
        height: 100%;
        display: flex;
        flex-direction: column;
        overflow: hidden;
        border-radius: 20px;
        border: 1px solid var(--line);
        background: #fff;
        color: inherit;
        box-shadow: 0 1px 2px rgba(15, 23, 42, .04);
        transition: transform .18s ease, box-shadow .18s ease, border-color .18s ease;
      }
      .card:hover {
        transform: translateY(-4px);
        border-color: #c7d2fe;
        box-shadow: 0 14px 32px rgba(55, 48, 163, .14);
      }
      .card:has(.open:focus-visible) { outline: 4px solid var(--accent-2); outline-offset: 3px; }
      .open:focus-visible { outline: none; }
      .class-card { box-shadow: inset 0 6px 0 var(--accent), 0 1px 2px rgba(15, 23, 42, .04); }
      .picture {
        height: 190px;
        display: grid;
        place-items: center;
        padding: 18px;
        background: linear-gradient(135deg, var(--accent-soft), #fff7ed);
        border-bottom: 1px solid var(--line);
      }
      .picture svg { height: 100%; width: auto; max-width: 100%; }
      .picture img { width: calc(100% + 36px); height: calc(100% + 36px); margin: -18px; object-fit: cover; }
      .cover-art-name { font-family: "JetBrains Mono", monospace; font-size: 22px; font-weight: 700; fill: var(--ink); }
      .cover-art-obj { font-family: Lexend, sans-serif; font-size: 26px; font-weight: 700; fill: var(--ink); }
      .text { display: flex; flex-direction: column; gap: 8px; padding: 20px 22px 22px; flex: 1; }
      h2 { margin: 0; font-size: 22px; line-height: 1.25; font-weight: 600; }
      .text p { margin: 0; font-size: 16px; line-height: 1.55; color: var(--muted); flex: 1; }
      .links { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; margin-top: 6px; }
      .open { font-size: 16px; font-weight: 600; color: var(--accent); text-decoration: none; }
      .open::after { content: ""; position: absolute; inset: 0; border-radius: inherit; }
      .card:hover .open span { margin-left: 4px; }
      .count { font-size: 15px; color: var(--muted); }
      .download {
        position: relative;
        z-index: 1;
        padding: 6px 14px;
        border-radius: 999px;
        border: 1.5px solid var(--accent-2);
        background: #fff;
        color: var(--accent-2);
        font-size: 15px;
        font-weight: 600;
        text-decoration: none;
        transition: background .15s ease, color .15s ease;
      }
      .download:hover { background: var(--accent-2); color: #fff; }
      .download:focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
      .download .size { font-weight: 400; opacity: .8; }
      @media (max-width: 620px) {
        .topbar-inner { padding: 0 12px; }
        .brand { font-size: 16px; }
        .tab { padding: 0 10px; font-size: 16px; }
        .menu { min-width: 260px; max-width: calc(100vw - 24px); }
        header { padding-top: 36px; }
        ul.grid { grid-template-columns: 1fr; }
      }`
}

main()
