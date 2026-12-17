// Shared helpers for the build and export scripts: where the classes are,
// what each class.json says, and which class a command is about.
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { dirname, join, relative, resolve, sep } from 'node:path'
import { fileURLToPath } from 'node:url'

export const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
export const classesDir = join(root, 'classes')

// Every published class: a folder in classes/ with a class.json. Folders whose
// name starts with "_" (such as classes/_template) are not published.
export function listClasses() {
  return readdirSync(classesDir)
    .filter(id => !id.startsWith('_') && existsSync(join(classesDir, id, 'class.json')))
    .sort()
    .map(readClass)
}

// class.json: { "code": "COMP 1600", "name": "Introduction to Programming",
//               "description": "One or two sentences for the main page." }
export function readClass(id) {
  const file = join(classesDir, id, 'class.json')
  if (!existsSync(file))
    throw new Error(`Class not found: ${id} (no classes/${id}/class.json)`)
  const info = JSON.parse(readFileSync(file, 'utf8'))
  return {
    id,
    dir: join(classesDir, id),
    code: info.code || id.toUpperCase(),
    name: info.name || id,
    description: info.description || '',
  }
}

// The class a command is about: the CLASS environment variable, or else the
// class folder the command was started from (npm sets INIT_CWD to that
// folder). Returns undefined when neither applies, meaning "every class".
export function selectedClassId() {
  const fromEnv = process.env.CLASS?.trim()
  if (fromEnv)
    return fromEnv
  const cwd = process.env.INIT_CWD || process.cwd()
  const rel = relative(classesDir, resolve(cwd))
  if (!rel || rel.startsWith('..') || resolve(rel) === rel)
    return undefined
  return rel.split(sep)[0]
}

// The decks of one class, in order: folders in classes/<id>/lectures/ with a
// slides.md. Folders whose name starts with "_" are drafts.
export function listDecks(cls) {
  const lectures = join(cls.dir, 'lectures')
  if (!existsSync(lectures))
    return []
  return readdirSync(lectures)
    .filter(name => !name.startsWith('_') && existsSync(join(lectures, name, 'slides.md')))
    .sort()
}

// A deck's title and topic from its slides.md: "COMP 1600 – Topic" gives
// "Topic" (the course code, and a week label if an older deck still has one,
// are dropped).
export function readDeckTitle(cls, name) {
  const text = readFileSync(join(cls.dir, 'lectures', name, 'slides.md'), 'utf8')
  const head = text.replace(/\r\n/g, '\n').match(/^---\n([\s\S]*?)\n---/)?.[1] ?? ''
  const title = head.match(/^title:\s*(.+)$/m)?.[1].trim() || name
  const topic = title.replace(/^.*?\s+[–-]\s+/, '').replace(/^Week \d+, Lecture \d+\s+[–-]\s+/, '')
  return { title, topic }
}

// File names of the PowerPoint copies in classes/<id>/powerpointslides/, as a
// Map from deck folder name to file name. Each name is the course code and the
// deck's topic, e.g. COMP1600-2D-Arrays.pptx, so neither the file nor its
// download link shows the deck folder's week number. If two decks share a
// topic, the later one gets -2, -3, ...
export function pptxNames(cls) {
  const code = cls.code.replace(/\s+/g, '')
  const names = new Map()
  const used = new Set()
  for (const deck of listDecks(cls)) {
    // Accented letters become plain ones (Vigenère → Vigenere): NFKD splits
    // "è" into "e" plus an accent mark, and the marks are dropped.
    const slug = readDeckTitle(cls, deck).topic.normalize('NFKD').replace(/\p{M}/gu, '')
      .replace(/[^A-Za-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'slides'
    let file = `${code}-${slug}.pptx`
    for (let n = 2; used.has(file.toLowerCase()); n++)
      file = `${code}-${slug}-${n}.pptx`
    used.add(file.toLowerCase())
    names.set(deck, file)
  }
  return names
}
