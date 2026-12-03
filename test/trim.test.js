const test = require("node:test");
const assert = require("node:assert/strict");
const { cleanCoords } = require("../index.js");
const { lineString, point } = require("@turf/helpers");

test("a straight middle point drops and the name stays", () => {
  const cable = lineString([[0, 1], [2, 1], [5, 1], [5, 4]], { name: "cable" });
  const trimmed = cleanCoords(cable);
  assert.deepEqual(trimmed.geometry.coordinates, [[0, 1], [5, 1], [5, 4]]);
  assert.equal(trimmed.properties.name, "cable");
  assert.equal(cable.geometry.coordinates.length, 4);
  assert.equal(cable.properties.name, "cable");
});

test("rewriting the cable removes the middle point on the original", () => {
  const cable = lineString([[0, 2], [3, 2], [6, 2]], { name: "cable" });
  const trimmed = cleanCoords(cable, { mutate: true });
  assert.equal(trimmed, cable);
  assert.deepEqual(cable.geometry.coordinates, [[0, 2], [6, 2]]);
});

test("a single pin comes back as the same pin", () => {
  const pin = point([1, 2], { name: "pin" });
  assert.equal(cleanCoords(pin), pin);
  assert.equal(pin.properties.name, "pin");
});
