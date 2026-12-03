# Architecture

Pincelada is a zero-build, client-side web application designed to run directly from static hosting (such as GitHub Pages) or a local `index.html`.

## Directory Structure

```text
pincelada/
├── index.html                 # Application markup, metadata, and controls
├── style.css                  # Dark-theme styling and responsive layout
├── src/
│   ├── app.js                 # UI, image pipeline, SVG/PNG export, and vendored math
│   └── color-math.js          # Pure color-space & ratio helpers (tested in Node)
├── tests/
│   └── color.test.js          # Unit tests for color math (node --test)
├── assets/                    # README screenshots
└── .github/workflows/ci.yml   # CI: syntax check + unit tests
```

## Core Design Decisions

1. **CIELAB for Quantization:** Grouping pixels in $L^*a^*b^*$ rather than sRGB ensures that color distance corresponds to human perception.
2. **Polylabel for Numbering:** Concave or L-shaped regions often have centroids outside the shape; Polylabel guarantees each number sits at the widest interior point.
3. **Kubelka–Munk + CIEDE2000:** Physical mixing is approximated in spectral space, while recipe accuracy is evaluated perceptually using CIEDE2000 ($\Delta E$).
4. **Single-SVG Stage:** Rendering the study as one `<svg>` element allows crisp zooming/panning, interactive color highlighting, and direct SVG/PNG export from the same source of truth.
