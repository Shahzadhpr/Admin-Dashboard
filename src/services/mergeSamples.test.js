import { test } from "node:test";
import assert from "node:assert/strict";
import { isSampleRecord, mergeSampleRecords } from "./mergeSamples.js";

const samples = [
  { id: "sample-product-1", source: "sample", title: "آیفون 16" },
  { id: "sample-product-2", source: "sample", title: "Samsung S23" },
];

test("empty API still shows the sample catalog", () => {
  assert.deepEqual(mergeSampleRecords([], samples, (p) => p.title), samples);
});

test("API records are appended after samples", () => {
  const api = [{ id: 9, title: "هدفون بی‌سیم" }];
  const merged = mergeSampleRecords(api, samples, (p) => p.title);
  assert.equal(merged.length, 3);
  assert.equal(merged[2].id, 9);
});

test("sample duplicated on the API is not shown twice", () => {
  const api = [{ id: 9, title: " آیفون 16 " }];
  const merged = mergeSampleRecords(api, samples, (p) => p.title);
  assert.equal(merged.length, 2);
  assert.equal(merged[1].id, 9);
});

test("isSampleRecord only matches local samples", () => {
  assert.equal(isSampleRecord(samples[0]), true);
  assert.equal(isSampleRecord({ id: 9 }), false);
  assert.equal(isSampleRecord(undefined), false);
});
