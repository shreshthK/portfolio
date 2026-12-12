# Kandari OS

Shreshth Kandari’s desktop portfolio runs on React, TypeScript, and Vite. The desktop combines projects, work history, and contact information with a small arcade, pixel editor, sequencer, and simulated terminal.

## Development

Run `npm ci` to install the locked dependencies, then `npm run dev` to start the local server.

| Command | Result |
| --- | --- |
| `npm run lint` | Check TypeScript and React source with ESLint |
| `npm run build` | Type-check the project and build the site in `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run standalone` | Create `previews/KandariOS.html` with the résumé and app embedded for offline use |

## Editing the portfolio

- Edit `src/data/projects.ts` and `src/data/timeline.ts` for projects and experience.
- Update the introduction, bio, and contact links in `src/os/Content.tsx`.
- Replace `src/assets/shreshth resume.pdf` to update the download.
- The desktop and window controls live in `src/os/Desktop.tsx`. The interactive apps live in `src/os/Toys.tsx`.

The site stores preferences, discoveries, artwork, beats, and the high score in the visitor’s browser when local storage is available.
