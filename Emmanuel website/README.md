# Emmanuel Mukanku: Portfolio

Single-page developer portfolio built with React, Vite and Tailwind CSS.

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run lint
npm run build    # outputs to dist/
npm run preview  # serves the production build
```

## Editing content

All text, links, projects and experience live in `src/data.js`.

- **Project screenshots:** add the image to `public/images/` and set `image: '/images/<file>.png'` on the project. Until then a gradient with the project's initials is shown.
- **Project links:** set `demo` / `github` on a project. A link set to `null` is hidden.
- **Resume:** place the CV at `public/resume.pdf`. The nav "Resume" link and the "View Resume" button both point there.
