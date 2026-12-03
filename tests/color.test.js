import test from "node:test";
import assert from "node:assert/strict";
import {
  rgbToLab,
  labDistanceSq,
  gcd,
  simplifyParts,
  orderPaletteByLuminance,
  isApproximateMix,
} from "../src/color-math.js";

test("rgbToLab converts pure black and pure white accurately", () => {
  const black = rgbToLab(0, 0, 0);
  const white = rgbToLab(255, 255, 255);

  assert.ok(Math.abs(black[0] - 0) < 0.01);
  assert.ok(Math.abs(white[0] - 100) < 0.01);
  assert.ok(Math.abs(white[1]) < 0.05);
  assert.ok(Math.abs(white[2]) < 0.05);
});

test("rgbToLab places red on positive a* and green on negative a*", () => {
  const red = rgbToLab(255, 0, 0);
  const green = rgbToLab(0, 255, 0);

  assert.ok(red[1] > 50, `Expected red a* > 50, got ${red[1]}`);
  assert.ok(green[1] < -50, `Expected green a* < -50, got ${green[1]}`);
});

test("labDistanceSq is zero for identical colors and symmetric", () => {
  const a = [50, 20, -10];
  const b = [60, 15, -5];

  assert.equal(labDistanceSq(a, a), 0);
  assert.equal(labDistanceSq(a, b), labDistanceSq(b, a));
  assert.equal(labDistanceSq(a, b), 150);
});

test("gcd and simplifyParts reduce pigment ratios to lowest terms", () => {
  assert.equal(gcd(6, 4), 2);
  assert.deepEqual(simplifyParts([4, 6, 2]), [2, 3, 1]);
  assert.deepEqual(simplifyParts([2, 3, 5]), [2, 3, 5]);
});

test("orderPaletteByLuminance sorts darkest (1) to lightest (n)", () => {
  const unsorted = [
    { lab: [90, 0, 0], rgb: [230, 230, 230] },
    { lab: [10, 0, 0], rgb: [25, 25, 25] },
    { lab: [50, 0, 0], rgb: [120, 120, 120] },
  ];
  const ordered = orderPaletteByLuminance(unsorted);

  assert.deepEqual(
    ordered.map((c) => c.id),
    [1, 2, 3],
  );
  assert.deepEqual(
    ordered.map((c) => c.lab[0]),
    [10, 50, 90],
  );
});

test("isApproximateMix flags deltaE > 6", () => {
  assert.equal(isApproximateMix(5.9), false);
  assert.equal(isApproximateMix(6.0), false);
  assert.equal(isApproximateMix(6.1), true);
});
