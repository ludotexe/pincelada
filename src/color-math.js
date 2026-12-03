// Pure color-space & pigment-ratio helpers for Pincelada

const REF_X = 0.95047;
const REF_Y = 1.0;
const REF_Z = 1.08883;

function linearizeChannel(c) {
  const v = c / 255;
  return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
}

function labF(t) {
  return t > 0.008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116;
}

/**
 * Converts sRGB (0–255) to CIELAB [L*, a*, b*] using D65 illuminant.
 */
export function rgbToLab(r, g, b) {
  const lr = linearizeChannel(r);
  const lg = linearizeChannel(g);
  const lb = linearizeChannel(b);

  const x = labF((0.4124 * lr + 0.3576 * lg + 0.1805 * lb) / REF_X);
  const y = labF((0.2126 * lr + 0.7152 * lg + 0.0722 * lb) / REF_Y);
  const z = labF((0.0193 * lr + 0.1192 * lg + 0.9505 * lb) / REF_Z);

  return [116 * y - 16, 500 * (x - y), 200 * (y - z)];
}

/**
 * Squared Euclidean distance between two CIELAB colors.
 */
export function labDistanceSq(lab1, lab2) {
  const dl = lab1[0] - lab2[0];
  const da = lab1[1] - lab2[1];
  const db = lab1[2] - lab2[2];
  return dl * dl + da * da + db * db;
}

/**
 * Greatest common divisor (Euclidean algorithm) for simplifying paint ratios.
 */
export function gcd(a, b) {
  return b ? gcd(b, a % b) : a;
}

/**
 * Reduces an array of integer paint parts to its lowest whole-number ratio.
 */
export function simplifyParts(parts) {
  const divisor = parts.reduce((acc, val) => gcd(acc, val), 0);
  return divisor > 1 ? parts.map((v) => v / divisor) : parts.slice();
}

/**
 * Orders palette entries from darkest (L* lowest, id=1) to lightest (id=n).
 */
export function orderPaletteByLuminance(palette) {
  return [...palette]
    .sort((a, b) => a.lab[0] - b.lab[0])
    .map((entry, idx) => ({ ...entry, id: idx + 1 }));
}

/**
 * Returns true when perceptual color difference (ΔE) exceeds the threshold.
 */
export function isApproximateMix(deltaE, threshold = 6) {
  return deltaE > threshold;
}
