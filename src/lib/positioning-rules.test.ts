import assert from "node:assert/strict";
import test from "node:test";
import { resolveSubLines, withSource } from "./positioning-rules.ts";

const euro = (value: number) => `€ ${value}`;

test("een regel met {prijs} valt weg zolang de prijs null is", () => {
  const lines = ["Live in 14 dagen.", "Vanaf {prijs} per maand.", "Op onze eigen infrastructuur."];
  assert.deepEqual(resolveSubLines(lines, null, euro), [
    "Live in 14 dagen.",
    "Op onze eigen infrastructuur.",
  ]);
});

test("een regel met {prijs} krijgt het bedrag ingevuld zodra het er is", () => {
  const lines = ["Vanaf {prijs} per maand."];
  assert.deepEqual(resolveSubLines(lines, 499, euro), ["Vanaf € 499 per maand."]);
});

test("regels zonder plaatshouder blijven staan, met en zonder prijs", () => {
  const lines = ["Live in 14 dagen."];
  assert.deepEqual(resolveSubLines(lines, null, euro), lines);
  assert.deepEqual(resolveSubLines(lines, 499, euro), lines);
});

test("een stat zonder waarde, bron of peildatum rendert niet", () => {
  const stats = [
    { value: 150100, label: "a", source: "https://example.org", asOf: "juni 2026" },
    { value: null, label: "b", source: "https://example.org", asOf: "juni 2026" },
    { value: 24, label: "c", source: null, asOf: "juli 2026" },
    { value: 24, label: "d", source: "https://example.org", asOf: null },
    { value: 24, label: "e", source: "", asOf: "" },
  ];

  assert.deepEqual(
    withSource(stats).map((stat) => stat.label),
    ["a"],
  );
});

test("zonder onderbouwde stats blijft er een lege lijst over, geen placeholder", () => {
  const stats = [{ value: null, label: "a", source: null, asOf: null }];
  assert.deepEqual(withSource(stats), []);
});
