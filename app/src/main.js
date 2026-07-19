import { marked } from 'marked'
import { parseSheet, CHAPTERS } from './md.js'
import './style.css'

const files = import.meta.glob('../../rituals/[0-9]*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
})

const sheets = Object.entries(files)
  .map(([path, raw]) => parseSheet(raw, path))
  .sort((a, b) => a.meta.file.localeCompare(b.meta.file))

const bySlug = new Map(sheets.map((s) => [s.meta.slug, s]))

// Turn references to other sheets (markdown links, `NN-slug.md` mentions,
// or bare NN-slug.md) into in-app links.
function linkRefs(body) {
  body = body.replace(/\]\((?:\.\/)?\d{2}-([a-z0-9-]+)\.md\)/g, '](#/$1)')
  body = body.replace(/`?\d{2}-([a-z0-9-]+)\.md`?/g, (m, slug) => {
    const s = bySlug.get(slug)
    return s ? `[${s.meta.name}](#/${slug})` : m
  })
  return body
}

// Collapse reference sections so the follow-along content leads the page.
const FOLD = /^(\d+\.\s*)?(purpose|preparation|pronunciation notes|notes|setup)\b/i
function foldSections(article) {
  for (const h2 of [...article.querySelectorAll('h2')]) {
    if (!FOLD.test(h2.textContent.trim())) continue
    const details = document.createElement('details')
    const summary = document.createElement('summary')
    summary.append(...h2.childNodes)
    details.append(summary)
    let node = h2.nextSibling
    while (node && !(node.nodeType === 1 && /^H[12]$/.test(node.tagName))) {
      const next = node.nextSibling
      details.append(node)
      node = next
    }
    h2.replaceWith(details)
  }
}
const app = document.getElementById('app')

// ---------- theme ----------
function applyTheme() {
  const saved = localStorage.getItem('theme')
  const dark = saved ? saved === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches
  document.documentElement.dataset.theme = dark ? 'dark' : 'light'
}
function toggleTheme() {
  const dark = document.documentElement.dataset.theme === 'dark'
  localStorage.setItem('theme', dark ? 'light' : 'dark')
  applyTheme()
}
applyTheme()

// ---------- wake lock (keep the screen on while following along) ----------
let wakeLock = null
async function toggleWakeLock(btn) {
  if (wakeLock) {
    await wakeLock.release()
    wakeLock = null
  } else {
    try {
      wakeLock = await navigator.wakeLock.request('screen')
      wakeLock.addEventListener('release', () => {
        wakeLock = null
        btn.classList.remove('on')
      })
    } catch {
      /* unsupported or denied */
    }
  }
  btn.classList.toggle('on', !!wakeLock)
}
document.addEventListener('visibilitychange', async () => {
  const btn = document.querySelector('.wake')
  if (document.visibilityState === 'visible' && btn?.classList.contains('on') && !wakeLock) {
    try {
      wakeLock = await navigator.wakeLock.request('screen')
    } catch {}
  }
})

// ---------- views ----------
function chrome(inner, { back = false } = {}) {
  return `
    <header class="bar">
      ${back ? '<a class="back" href="#/">&#8592; Rituals</a>' : '<span></span>'}
      <span class="bar-actions">
        ${back && 'wakeLock' in navigator ? '<button class="wake" title="Keep screen awake">&#9788;</button>' : ''}
        <button class="theme" title="Light / dark">&#9789;</button>
      </span>
    </header>
    ${inner}
    <footer class="colophon">&#10022;</footer>`
}

function renderIndex() {
  const groups = CHAPTERS.map((ch) => {
    const items = sheets.filter((s) => ch.prefixes.includes(s.meta.prefix))
    if (!items.length) return ''
    return `
      <section class="group">
        <h2>${ch.title}</h2>
        <ul>
          ${items
            .map(
              (s) => `
            <li>
              <a href="#/${s.meta.slug}">
                <span class="item-name">${s.meta.name}</span>
                ${s.meta.purpose ? `<span class="item-purpose">${s.meta.purpose}</span>` : ''}
              </a>
            </li>`
            )
            .join('')}
        </ul>
      </section>`
  }).join('')

  app.innerHTML = chrome(`
    <main class="index">
      <h1 class="site-title">New Avatar Power</h1>
      <p class="site-sub">Ritual cheat sheets &middot; Geof Gray-Cobb, 1974</p>
      ${groups}
    </main>`)
}

async function renderSheet(slug) {
  const sheet = bySlug.get(slug)
  if (!sheet) return renderIndex()
  const { meta, body } = sheet

  const chips = [
    meta.book_pages ? `pp. ${meta.book_pages}` : '',
    ...(Array.isArray(meta.entities) ? meta.entities : []),
  ]
    .filter(Boolean)
    .map((c) => `<span class="chip">${c}</span>`)
    .join('')

  app.innerHTML = chrome(
    `
    <main class="sheet">
      <div class="meta">${chips}</div>
      <div class="audio-slot" hidden></div>
      <article>${marked.parse(linkRefs(body))}</article>
    </main>`,
    { back: true }
  )
  foldSections(document.querySelector('article'))
  window.scrollTo(0, 0)

  // audio track, if a recording has been dropped into public/audio/<slug>.(mp3|m4a)
  for (const ext of ['mp3', 'm4a']) {
    const url = `/audio/${slug}.${ext}`
    try {
      const res = await fetch(url, { method: 'HEAD' })
      const type = res.headers.get('content-type') || ''
      if (res.ok && !type.includes('text/html')) {
        const slot = document.querySelector('.audio-slot')
        if (slot) {
          slot.hidden = false
          slot.innerHTML = `<audio controls preload="metadata" src="${url}"></audio>`
        }
        break
      }
    } catch {}
  }
}

// ---------- routing ----------
function route() {
  const slug = location.hash.replace(/^#\/?/, '')
  if (slug) renderSheet(slug)
  else renderIndex()
}
window.addEventListener('hashchange', route)
document.addEventListener('click', (e) => {
  if (e.target.closest('.theme')) toggleTheme()
  const wake = e.target.closest('.wake')
  if (wake) toggleWakeLock(wake)
})
route()
