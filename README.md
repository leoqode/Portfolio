# Leonardo Jimenez

[My portfolio](https://leoqode.github.io/Portfolio/) uses plain HTML for the profile and Three.js for the interactive black hole.

## Run locally

Use Node.js 24 or later and npm.

```sh
npm ci
npm run dev
```

Run `npm run check` for lint, regression tests, type checking, a production build and an npm audit. Run `npm run preview` to serve the contents of `dist/`.

## Editing

- Edit the profile, project descriptions and stable links in `index.html`.
- The original React entry for the scene lives in `src/components/AlwaysHatedLamePorfolios/BlackHoleLetterAnimation.tsx`. It provides keyboard, pointer and touch access to the two orbiting links. If an account changes, update its URL both there and in the profile.
- `src/space/scene.ts` contains camera movement, playback, controls and the render loop. The scroll position drives the camera along the path in `descent.ts`. The reader chooses the viewing angle. The top margin of `#profile` in `src/App.css` sets the distance to scroll. The profile occupies the final viewport. It fades in at a fixed position. Extra content, such as an open journal entry, scrolls within the profile after arrival.
- `accretion.ts`, `disk.ts`, `halo.ts`, `horizon.ts` and `optics.ts` draw the disk, bent light, orbiting grains and lens glow. This is an artistic approximation. [Eric Bruneton’s work on black hole rendering](https://ebruneton.github.io/black_hole_shader/) is a useful reference for the optics.
- `sculpture.ts`, `casing.ts` and `glyphs.ts` build the two reliefs. `orbit.ts` moves them with the gas in the disk plane. `lens.ts` bends their apparent position around the shadow, then stretches the outline along the projected flow. `projectLink.ts` applies that transform to the native link targets.
- `fragments.ts` samples both meshes by surface area. `erosion.ts` sets the same release point for each piece of metal and its corresponding dust. `debris.ts` carries those grains into the rotating gas. Scrubbing back reverses the breakup.
- `studio.ts` samples the animated gas in disk coordinates. `metal.ts` uses that map for area lighting and reflections. `reliefMask.ts` projects each emblem’s geometry to cast soft shadows on its backing.
- `deepField.ts` moves the stars on inclined orbits and uses the same positions for their faint secondary images. Drag to look around. When the canvas has keyboard focus, use the arrow keys to rotate, P to toggle playback and R to reset the view. Scroll into the shadow to reveal the profile. After a brief black frame, rendering stops until you scroll back. Reduced motion starts playback paused and skips the close pass. Without WebGL2 the site displays a still and plain links.

## Publishing

The workflow builds and checks pull requests with read-only access. Pushes to main that pass those checks publish the site to the existing gh-pages branch. Relative asset and research links work under the repository path `/Portfolio/`. The site needs no API keys. Third-party credits are in `public/credits.txt`.

## Notebook and papers

Each paper in the HTML links to its PDF, film, LaTeX source, Lean source and verification record in `public/math/`. Keep each set together when revising an article. The two films load only when a visitor follows a link.

The cube film is stored in ordered parts in `media/cubes/`. The development, test and build commands use `tools/film.mjs` to verify the SHA-256 digest and assemble `public/math/cubes/demo.mp4`. To replace the film, update the parts and the digest together. The published MP4 is the original file without re-encoding.

The lower torn-paper fragment frames the original side-nine drawing at the bottom left of notebook page 6. It opens the full handwritten construction. Maps switches to page 5. Hover briefly, tap, or focus the drawing and press Enter or Space. Escape or Close returns to the drawing. The files `public/math/cubes/sketch-5.jpg` and `sketch-6.jpg` are the embedded JPEG streams Im5 and Im6 from Scanned Documents.pdf, without re-encoding. The reader tests verify the original bytes. The reader controls live in `src/reader.ts`.

The landscape in `public/illustration/field.png` is original generated artwork. The diagrams come from the attached mathematics. Run `python3 tools/drawing.py` to project the 121 side-nine cells from the cube Lean archive. Run `python3 tools/notebook.py` to regenerate the five layer grids, paper textures and torn edges. Its redrawn density sketch is unused. The two scripts read the distributed archives and use only the Python standard library.

## Journal references

Each note has a native HTML disclosure with an excerpt from the printed solver list. Select the author’s name for the printed byline or the excerpt for a larger view. The DOI links go to the complete column. The proof verification links open the separate mathematical checks.

- [AMM 12439, October 2025](https://doi.org/10.1080/00029890.2025.2532298). O. P. Lossers is the author on p. 829. The additional solvers on p. 831 are K. Gatesman, R. Stong and the proposer, Haoran Chen. The group is not listed.
- [AMM 12512, November 2026](https://doi.org/10.1080/00029890.2026.2713943). Zixuan Wang is the author on p. 895. Page 896 acknowledges Texas State University Problem Solvers as a group.

Only the byline and solver-list excerpts appear in the site assets. Run `python3 tools/traces.py` for the decorative arcs and dust. The landscape is displayed in monochrome via CSS. Its source image is unchanged.
