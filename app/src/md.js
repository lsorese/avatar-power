// Frontmatter parsing for the ritual sheets.

export function parseSheet(raw, path) {
  const m = raw.match(/^---\n([\s\S]*?)\n---\n?/)
  const meta = {}
  let body = raw
  if (m) {
    body = raw.slice(m[0].length)
    for (const line of m[1].split('\n')) {
      const kv = line.match(/^(\w+):\s*(.*)$/)
      if (!kv) continue
      let v = kv[2].replace(/\s+#.*$/, '').trim()
      if (v.startsWith('[')) {
        v = v.replace(/^\[|\]$/g, '')
        meta[kv[1]] = v ? v.split(',').map((s) => s.trim().replace(/^"|"$/g, '')) : []
      } else {
        meta[kv[1]] = v.replace(/^"|"$/g, '')
      }
    }
  }
  const file = path.split('/').pop()
  meta.file = file
  meta.prefix = file.slice(0, 2)
  meta.slug = meta.slug || file.replace(/^\d+-/, '').replace(/\.md$/, '')
  return { meta, body }
}

export const CHAPTERS = [
  { prefixes: ['00', '01'], title: 'Foundation' },
  { prefixes: ['02'], title: 'Chants, Invocations & Incantations' },
  { prefixes: ['03'], title: 'The Magic Mentor' },
  { prefixes: ['04'], title: 'Knowing the Future' },
  { prefixes: ['05'], title: 'Testing Your Power' },
  { prefixes: ['06'], title: 'The Pendulum' },
  { prefixes: ['07'], title: 'The Titanic Rituals' },
  { prefixes: ['08'], title: 'Attack & Defense' },
  { prefixes: ['09'], title: 'Astral Travel' },
  { prefixes: ['10'], title: 'Mastery' },
]
