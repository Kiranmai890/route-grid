const assert = require("node:assert/strict");
const { search } = require("./model");
for (let n = 0; n < 128; n++) {
  const walls = new Set(
    Array.from({ length: 7 }, (_, i) => i + 1).filter(
      (i) => n & (1 << (i - 1)),
    ),
  );
  assert.equal(
    search(3, 3, walls, true).path.length,
    search(3, 3, walls, false).path.length,
  );
}
assert.equal(search(4, 3, new Set(), true).path.length, 6);
assert.equal(search(2, 2, new Set([1, 2]), true).path.length, 0);
console.log("route-grid passed");
