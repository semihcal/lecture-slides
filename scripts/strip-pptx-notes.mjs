// Removes the speaker notes text from exported .pptx files, so the copies
// students download have no notes. The slides themselves are not changed.
//   node scripts/strip-pptx-notes.mjs            every class's powerpointslides/
//   node scripts/strip-pptx-notes.mjs a.pptx ... only these files
// export-pptx.mjs also calls stripNotes() after each export.
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'
import JSZip from 'jszip'
import { listClasses } from './classes.mjs'

// Each slide's notes live in ppt/notesSlides/notesSlideN.xml. The notes are
// the text runs (<a:r>) in the notes body; the slide number there is a field
// (<a:fld>), so removing the runs leaves an empty notes page.
export async function stripNotes(file) {
  const zip = await JSZip.loadAsync(readFileSync(file))
  let changed = 0
  for (const name of Object.keys(zip.files)) {
    if (!/^ppt\/notesSlides\/notesSlide\d+\.xml$/.test(name))
      continue
    const xml = await zip.file(name).async('string')
    const stripped = xml.replace(/<a:r>[\s\S]*?<\/a:r>/g, '')
    if (stripped !== xml) {
      zip.file(name, stripped)
      changed++
    }
  }
  if (changed) {
    const out = await zip.generateAsync({ type: 'nodebuffer', compression: 'DEFLATE' })
    writeFileSync(file, out)
  }
  return changed
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const files = process.argv.length > 2
    ? process.argv.slice(2)
    : listClasses().flatMap((cls) => {
        const folder = join(cls.dir, 'powerpointslides')
        return existsSync(folder)
          ? readdirSync(folder).filter(f => f.endsWith('.pptx')).sort().map(f => join(folder, f))
          : []
      })
  for (const file of files)
    console.log(`${file}: notes removed from ${await stripNotes(file)} slide(s)`)
}
