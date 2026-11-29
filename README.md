# lunix-website
Static website for [Lunix](https://github.com/wh2tedev/lunix). Plain HTML, CSS and JavaScript, no build step.

## Run locally
    python3 -m http.server
Open http://localhost:8000. JavaScript modules do not load from `file://`.

## Deploy
Push to a repository named `lunix-website`, then set Settings > Pages > Source to **GitHub Actions**.

## Structure
- `index.html`, `guide.html`, `project.html`: content
- `css/tokens.css`: app palettes; `base.css`: typography; `components.css`: UI and motion
- `js/layout.js`: header, footer, themes; `moon.js`: app moon; `gestures.js`: demo; `main.js`: entry
- `assets/`: icon and screenshots

## License
GPL-3.0.
