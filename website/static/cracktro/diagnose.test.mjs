import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import vm from "node:vm";

const source = readFileSync(new URL("./diagnose.js", import.meta.url), "utf8");

test("horizontal overflow ignores SVG scroll metrics but preserves HTML checks", () => {
  class SVGElement {}
  const context = vm.createContext({ SVGElement });
  vm.runInContext(source, context);

  const { horizontalSpill } = context.CracktroDiagnose;
  const svgText = Object.assign(new SVGElement(), { scrollWidth: 35, clientWidth: 20 });

  assert.equal(horizontalSpill(svgText), 0);
  assert.equal(horizontalSpill({ scrollWidth: 41, clientWidth: 20 }), 21);
});
