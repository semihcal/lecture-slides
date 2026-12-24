// Exports decks to classes/<class>/powerpointslides/<CODE>-<Topic>.pptx (named
// after the deck's topic, never its week; see pptxNames in classes.mjs), with
// the speaker notes removed. Every deck has one, for the instructor; agents
// re-export a deck after editing it. They are local only: .pptx files are
// ignored by git and the website has no PowerPoint downloads.
//   npm run export:pptx                                  every class
//   CLASS=comp1600 npm run export:pptx                   one class
//   CLASS=comp1600 DECK=week10-1 npm run export:pptx     one deck
// Run from inside a class folder, CLASS defaults to that class.
import { execSync } from 'node:child_process'
import { existsSync, mkdirSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { listClasses, listDecks, pptxNames, readClass, root, selectedClassId } from './classes.mjs'
import { stripNotes } from './strip-pptx-notes.mjs'

const classId = selectedClassId()
const selectedDeck = process.env.DECK?.trim()
if (selectedDeck && !classId)
  throw new Error('DECK needs a class: set CLASS too, or run the command from inside the class folder.')

const failed = []
let done = 0
for (const cls of classId ? [readClass(classId)] : listClasses()) {
  const output = join(cls.dir, 'powerpointslides')
  mkdirSync(output, { recursive: true })
  const names = selectedDeck ? [selectedDeck] : listDecks(cls)
  const files = pptxNames(cls)
  for (const name of names) {
    const entry = join(cls.dir, 'lectures', name, 'slides.md')
    if (!existsSync(entry))
      throw new Error(`Deck not found: classes/${cls.id}/lectures/${name}`)
    if (!files.has(name))
      throw new Error(`classes/${cls.id}/lectures/${name} is a draft (its name starts with "_"), so it has no download.`)
    const file = join(output, files.get(name))
    console.log(`\n=== ${cls.id}/${name} ===`)
    try {
      execSync(
        `npx slidev export "${entry}" --format pptx --output "${file}" --timeout 120000`,
        { cwd: root, stdio: 'inherit' },
      )
      // A full disk can leave an empty file behind without an error.
      if (!existsSync(file) || statSync(file).size === 0)
        throw new Error('empty file')
      await stripNotes(file)
      done++
    }
    catch {
      failed.push(`${cls.id}/${name}`)
    }
  }
}

if (failed.length) {
  console.error(`\nExport failed for: ${failed.join(', ')}`)
  process.exit(1)
}
console.log(`\nExported ${done} deck(s).`)
