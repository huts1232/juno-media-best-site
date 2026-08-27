import assert from "node:assert/strict";
import test from "node:test";
import { formatAge, STALE_AFTER_MS, toMetricsState } from "./metrics.ts";

const NOW = Date.parse("2026-08-27T12:00:00.000Z");

test("geen payload levert een lege staat", () => {
  assert.deepEqual(toMetricsState(null, NOW), { status: "empty" });
});

test("een payload zonder waarden levert een lege staat", () => {
  const state = toMetricsState({ values: {}, measuredAt: new Date(NOW).toISOString() }, NOW);
  assert.deepEqual(state, { status: "empty" });
});

test("een metric zonder bron valt weg, de andere blijven staan", () => {
  const state = toMetricsState(
    {
      values: { agentsInProduction: 12, hoursSavedThisMonth: undefined, daysToLive: 14 },
      measuredAt: new Date(NOW).toISOString(),
    },
    NOW,
  );

  assert.equal(state.status, "ok");
  if (state.status !== "ok") return;
  assert.deepEqual(state.values, { agentsInProduction: 12, daysToLive: 14 });
  assert.equal(state.stale, false);
});

test("waarden ouder dan een uur gelden als laatst bekende stand", () => {
  const measuredAt = new Date(NOW - STALE_AFTER_MS - 60_000).toISOString();
  const state = toMetricsState({ values: { agentsInProduction: 3 }, measuredAt }, NOW);

  assert.equal(state.status, "ok");
  if (state.status !== "ok") return;
  assert.equal(state.stale, true);
});

test("een waarde die geen getal is telt niet mee", () => {
  const state = toMetricsState(
    {
      values: { agentsInProduction: Number.NaN, daysToLive: 9 },
      measuredAt: new Date(NOW).toISOString(),
    },
    NOW,
  );

  assert.equal(state.status, "ok");
  if (state.status !== "ok") return;
  assert.deepEqual(state.values, { daysToLive: 9 });
});

test("formatAge schrijft de leeftijd uit", () => {
  assert.equal(formatAge(new Date(NOW - 30_000).toISOString(), NOW), "net");
  assert.equal(formatAge(new Date(NOW - 20 * 60_000).toISOString(), NOW), "20 minuten geleden");
  assert.equal(formatAge(new Date(NOW - 60 * 60_000).toISOString(), NOW), "een uur geleden");
  assert.equal(formatAge(new Date(NOW - 3 * 60 * 60_000).toISOString(), NOW), "3 uur geleden");
  assert.equal(formatAge(new Date(NOW - 26 * 60 * 60_000).toISOString(), NOW), "gisteren");
  assert.equal(formatAge(new Date(NOW - 72 * 60 * 60_000).toISOString(), NOW), "3 dagen geleden");
  assert.equal(formatAge("niet-een-datum", NOW), null);
});
