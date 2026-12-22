# macnamera.org

Static site for MacNamera’s projects — plain HTML, CSS, and JavaScript hosted on GitHub Pages without a build step. Serve the directory locally (for example, `python3 -m http.server`) to preview.

## Routes

- `/` — landing page and project index (`index.html`, `site.css`)
- `/gothic-rpg/` — untitled gothic action RPG (`gothic-rpg/index.html`, `style.css`, `script.js`, `assets/`)
- `/iron-march/` — project page for Last Stand: Iron March (`iron-march/index.html`)
- `/iron-march/play/` — built browser game copied from `iron-march/dist/`
- `/ynacraft/` — project page for YNACraft / Budgetkit (`ynacraft/index.html`)

## Updating Iron March

From the `iron-march` checkout:

```sh
npm run build
```

Then replace `iron-march/play/` with the contents of `iron-march/dist/`.

## Font licenses

Licenses are included under `assets/`:

- Px437 IBM VGA 8x16 by VileR (https://int10h.org/oldschool-pc-fonts/), CC BY-SA 4.0, unmodified
- Old Standard, SIL Open Font License 1.1

© 2026 MacNamera
