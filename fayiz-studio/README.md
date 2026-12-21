# Fayiz Studio

An editorial creative portfolio built with React, Vite, Tailwind CSS 4, GSAP, and Lenis.

## Run locally

From this directory, install dependencies and start Vite:

```sh
npm install
npm run dev
```

Create a production build with `npm run build`; output is written to `dist/`.

## Edit content

- `src/data/projects.js` — project title, category, year, colors, preview, description, services, and contact links.
- `src/App.jsx` — page sections and content composition.
- `src/components/ProjectShowcase.jsx` — draggable project slider and details interaction.
- `src/style.css` — palette tokens, layout, responsive rules, and animation styling. The primary brand tokens are at the end of the file.

`Escape` closes the menu/modal; the project slider supports drag, touch, and arrow keys. The Motion toggle and reduced-motion preference provide a quieter experience.
