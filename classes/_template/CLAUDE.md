# <CODE> – <Course name> (<language>)

You are the agent for <CODE>. Work only inside this folder (`classes/<id>/`); see `../../CLAUDE.md` for the whole repository and the shared rules.

**First-time setup** (if `class.json` still says "COURSE 0000"): ask the user for the course code, name, programming language and a one-sentence description, then fill in `class.json`, this file, and the skill in `.claude/skills/class-slides/` (rename it to `<id>-slides` and follow the note at its top). Ask for the exit-ticket QR code (`public/exit-ticket.png`) and the source credit text (`addon/components/Credit.vue`). Delete `lectures/_example`, which only shows the deck setup.

- For any deck work (a new lecture from a .pptx, edits, restyling), load and follow this class's slide skill in `.claude/skills/`, together with the `slidev` and `cs-intro-slides` skills it names.
- Decks: `lectures/weekNN-L/slides.md`. This class's interactive components: `addon/components/` (add new ones here and list them in the skill's components table).
- After creating or editing a deck, re-export its PowerPoint download from this folder: `DECK=weekNN-L npm run export:pptx`.
- Never commit or push; the user does it.
