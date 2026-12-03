# Pincelada

[![CI](https://github.com/ludotexe/pincelada/actions/workflows/ci.yml/badge.svg)](https://github.com/ludotexe/pincelada/actions/workflows/ci.yml)

> *A photograph, reduced to a palette you can paint.*

**Pincelada** is a 100% client-side web application that turns any photograph into a paint-by-numbers study with physical pigment mixing recipes.

- **Live demo (GitHub Pages):** https://ludotexe.github.io/pincelada/
- **Repository:** https://github.com/ludotexe/pincelada

---

## Screenshots

![Pincelada workspace](assets/interface.jpg)

| Exported study sheet | Interactive mixing recipe |
| :---: | :---: |
| ![Exported study sheet](assets/study-sheet.jpg) | ![Mixing recipe tooltip](assets/mixing-recipe.png) |

---

## How It Works (4-Step Pipeline)

Everything runs locally in your browser—no images are ever uploaded to a server.

1. **Perceptual Quantization & Region Merging**
   The image is converted from sRGB to **CIELAB** ($L^*a^*b^*$) and quantized into $k$ colors (2–40) ordered from darkest (`1`) to lightest (`n`). A majority filter and area-based region merging remove tiny, unpaintable islands (configurable via the *Simplify details* slider).
2. **Contour Extraction & Label Placement**
   Each region is traced into vector polygons using **Marching Squares** iso-contours. To place each region's number cleanly inside its shape, Pincelada computes the **pole of inaccessibility** (Polylabel) rather than a naive bounding-box center.
3. **Physical Pigment Mixing (Kubelka–Munk)**
   For each target color, Pincelada searches combinations of the user's selected pigments (up to 3 pigments, integer ratios) using a **Kubelka–Munk spectral reflectance model**, then ranks candidates by perceptual color difference (**CIEDE2000**, $\Delta E$).
4. **Vector & Raster Export**
   The final study sheet—including outlines, numbers, optional physical canvas grid guides (cm), and mixing legend—is assembled as an **SVG** and can be exported directly as **SVG** or **2× PNG**.

---

## Why Kubelka–Munk?

Digital RGB averaging is **additive/linear** and fails for physical paint: mixing `Blue + Yellow` in RGB produces gray. Real paint mixing is **subtractive** and depends on how pigments absorb ($K$) and scatter ($S$) light across wavelengths.

Kubelka–Munk models each pigment's $K/S$ ratio across the visible spectrum, so mixing `Ultramarine Blue + Cadmium Yellow` behaves like real paint and yields green.

---

## Limitations & Honesty

* **`ΔE > 6` ("approximate"):** Some target colors cannot be reached accurately with a given set of pigments. When the best achievable mix has $\Delta E > 6$, Pincelada explicitly flags it as `approximate · limited by selected paints`.
* **Real-world paint variation:** Physical tubes vary by brand, binder, and tinting strength. Treat the integer ratios (e.g., `2 parts Yellow Ochre + 3 parts Alizarin Crimson`) as starting points—always add dark pigments gradually into lighter ones.
* **Complex textures:** High-frequency details (hair, foliage) can still produce small regions; use the **Simplify details** slider to trade fine detail for paintability.

---

## Running Locally & Testing

```bash
git clone https://github.com/ludotexe/pincelada.git
cd pincelada
```

* **Run the app:** Open `index.html` in any modern browser.
* **Run color-math tests (Node.js 18+):**
  ```bash
  node --test
  ```

---

## License

[MIT](LICENSE) © 2026 [ludotexe](https://github.com/ludotexe)
