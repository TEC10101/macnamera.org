# macnamera.org

Static site for MacNamera’s projects — plain HTML, CSS, and JavaScript hosted on GitHub Pages without a build step. Serve the directory locally (for example, `python3 -m http.server`) to preview.

## Routes

- `/` — landing page and project index (`index.html`, `site.css`)
- `/gothic-rpg/` — untitled gothic action RPG (`gothic-rpg/index.html`, `style.css`, `script.js`, `assets/`)
- `/iron-march/` — project page for Last Stand: Iron March (`iron-march/index.html`)
- `/iron-march/play/` — released browser game published by Iron March’s deploy workflow
- `/ynacraft/` — project page for YNACraft / Budgetkit (`ynacraft/index.html`)

## Updating Iron March

Iron March’s deploy workflow updates `iron-march/play/` on `main` after the game passes its live check,
including on rollback. It copies the released `web/` files without `.br` files and keeps the last public
page’s assets for browsers that cache the page for ten minutes. No rebuild or manual copy is needed.

If publication fails, retry the workflow in `pages` mode to sync the running release and check the files
served by Pages. On the game page, `__IRON_MARCH__.version` and `__IRON_MARCH__.commit` in the browser
console identify the build.

## Font licenses

Licenses are included under `assets/`:

- Px437 IBM VGA 8x16 by VileR (https://int10h.org/oldschool-pc-fonts/), CC BY-SA 4.0, unmodified
- Old Standard, SIL Open Font License 1.1

© 2026 MacNamera
