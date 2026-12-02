# Pincelada

> *A photograph, reduced to a palette you can paint.*

**Pincelada** is a 100% client-side web application that turns any photograph into a paint-by-numbers study with physical pigment mixing recipes.

- **Live demo (GitHub Pages):** https://ludotexe.github.io/pincelada/
- **Repository:** https://github.com/ludotexe/pincelada

## Screenshots

![Pincelada workspace](assets/interface.jpg)

| Exported study sheet | Interactive mixing recipe |
| :---: | :---: |
| ![Exported study sheet](assets/study-sheet.jpg) | ![Mixing recipe tooltip](assets/mixing-recipe.png) |

## Features

- **Color quantization (2–40 colors):** Reduces your photograph into clean, numbered regions ordered from darkest (`1`) to lightest (`n`).
- **Physical pigment mixing:** Computes mixing recipes from your selected pigments using a spectral reflectance / Kubelka–Munk model, reporting perceptual color difference ($\Delta E$, CIEDE2000).
- **Grid guides:** Optional physical canvas grid overlay (configurable canvas width and cell size in cm).
- **Interactive study viewport:** Zoom, pan, and inspect each color's mixing recipe.
- **Export:** Download the final study as **SVG** or **PNG**.
- **Zero backend:** Runs completely in the browser; your photographs never leave your device.

## Running Locally

Because Pincelada is a self-contained single-file app:

1. Clone or download this repository:
   ```bash
   git clone https://github.com/ludotexe/pincelada.git
   ```
2. Open `index.html` directly in any modern browser.

## License

[MIT](LICENSE) © 2026 [ludotexe](https://github.com/ludotexe)
