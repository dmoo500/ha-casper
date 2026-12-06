import { strict as assert } from "node:assert";
import { test } from "node:test";
import { createId, selectedEntity } from "../../frontend/helpers/ha.ts";

test("Home Assistant Event selections and cleared values update the model", () => {
  const event = Object.assign(new Event("value-changed"), {
    detail: { value: "light.example" },
  });
  assert.equal(selectedEntity(event), "light.example");
  assert.equal(
    selectedEntity(
      new CustomEvent("value-changed", { detail: { value: undefined } }),
    ),
    "",
  );
  assert.throws(() => selectedEntity(new Event("value-changed")), TypeError);
});

test("IDs are valid v4 UUIDs without the secure-context randomUUID API", () => {
  const original = Object.getOwnPropertyDescriptor(globalThis, "crypto");
  let seed = 0;
  Object.defineProperty(globalThis, "crypto", {
    configurable: true,
    value: { getRandomValues: (bytes: Uint8Array) => bytes.fill(seed++) },
  });
  try {
    const ids = new Set(Array.from({ length: 10 }, () => createId()));
    assert.equal(ids.size, 10);
    for (const id of ids) {
      assert.match(
        id,
        /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
      );
    }
  } finally {
    if (original) Object.defineProperty(globalThis, "crypto", original);
  }
});
