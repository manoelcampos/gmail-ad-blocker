const test = require("node:test");
const assert = require("node:assert");
const { isAdLabel } = require("./content.js");

test("detects ad badges in English and Portuguese", () => {
  for (const label of ["Ad", " Ad ", "Sponsored", "Anúncio", "Patrocinado"]) {
    assert.ok(isAdLabel(label), label);
  }
});

test("ignores normal text", () => {
  for (const text of ["Admin", "Hello", "", "ad campaign"]) {
    assert.ok(!isAdLabel(text), text);
  }
});
