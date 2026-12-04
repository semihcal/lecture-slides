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
