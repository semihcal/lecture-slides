# Lecture slides for several classes

One repository and one GitHub Pages website for all of the instructor's classes. Each class is worked on by its own Claude agent started in that class's folder; this file applies to all of them.

## Layout

```
D:\courseSlides\
  site.json                 main page title, intro text and tabs
  theme\                    Slidev theme shared by every class (look, layouts, footer, Quiz, WorkTimer)
  scripts\                  build and export scripts shared by every class
  classes\
    comp1600\               one folder per class
      class.json            code, name and description shown on the main page
      CLAUDE.md             instructions for this class's agent
      .claude\skills\       this class's slide skill (local only, ignored by git)
      addon\components\     this class's own interactive components
      public\               images shared by this class's decks (exit-ticket.png)
      lectures\weekNN-L\    one Slidev deck per lecture (slides.md)
      powerpointslides\     PowerPoint downloads (speaker notes removed)
    _template\              starter folder for a new class (not published)
  .github\workflows\        GitHub Pages deploy: runs npm run build:all
```

The website: `/` is the main page (tab bar with Home and a Lectures menu that lists every class, plus one card per class); `/<class>/` is a class home page (one card per deck, with a PPTX download); `/<class>/<deck>/` is a deck.

## Rules for every agent

- Never commit or push. The user does it themselves.
- A class agent works only inside its own `classes/<class>/` folder. `theme/`, `scripts/`, `site.json`, `.github/` and other classes' folders are shared: change them only when the user asks, and say that the change affects every class.
- Every class uses the same template and teaching approach: the shared theme, the CS2023 (ACM/IEEE-CS/AAAI Computer Science Curricula 2023) aligned deck structure from the `cs-intro-slides` skill, 55-minute lectures, speaker notes that explain the content (no instructions to the instructor), an exit ticket at the end, and pictures only with a known licence (otherwise a drawing or an interactive). Each class's skill in `classes/<class>/.claude/skills/` has the details.
- Decks have no week or lecture number in the title, on the cover or on the home page: `title: <CODE> – Topic`, cover pill `<CODE>` only.

## Commands

Run from the repository root, or from inside a class folder (then they only touch that class):

```
npm run build:all                                  every class + main page into dist/
CLASS=comp1600 npm run build:all                   one class + main page
CLASS=comp1600 DECK=week10-1 npm run build:all     one deck
npm run export:pptx                                PowerPoint downloads for every class
CLASS=comp1600 DECK=week10-1 npm run export:pptx   one deck
npx slidev classes/comp1600/lectures/week10-1/slides.md   present / preview one deck
npx http-server dist -p 4789                       view the built site at http://localhost:4789/
```

## Adding a class

1. Copy `classes/_template` to `classes/<id>` (lower case, e.g. `comp2600`).
2. Fill in `class.json` (code, name, description) and the placeholders in its `CLAUDE.md`, rename `.claude/skills/class-slides` to `<id>-slides` and fill in its placeholders.
3. Put the class's exit-ticket QR code at `public/exit-ticket.png`, and set the source credit text in `addon/components/Credit.vue` (or leave the slot empty).
4. Start a new Claude agent in `classes/<id>/` and give it the class's PowerPoint files.

The class appears in the Lectures menu and on the main page at the next build.
