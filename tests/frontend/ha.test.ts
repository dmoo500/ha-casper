import { strict as assert } from "node:assert";
import { test } from "node:test";
import {
  createId,
  eventValue,
  inputValue,
  openEntityInfo,
  selectedEntity,
} from "../../frontend/helpers/ha.ts";

test("Home Assistant Event selections and cleared values update the model", () => {
  const event = Object.assign(new Event("value-changed"), {
    detail: { value: "light.example" },
  });
  assert.equal(selectedEntity(event), "light.example");
  assert.equal(
    eventValue(
      Object.assign(new Event("value-changed"), {
        detail: { value: "script" },
      }),
    ),
    "script",
  );
  assert.equal(
    eventValue(
      Object.assign(new Event("value-changed"), { detail: { value: "75" } }),
    ),
    "75",
  );
  assert.equal(
    selectedEntity(
      new CustomEvent("value-changed", { detail: { value: undefined } }),
    ),
    "",
  );
  assert.throws(() => selectedEntity(new Event("value-changed")), TypeError);
});

test("cleared Home Assistant inputs update the form with an empty value", () => {
  const input = Object.assign(new EventTarget(), {
    value: undefined as string | undefined,
  });
  let value = "previous";
  input.addEventListener("input", (event) => {
    value = inputValue(event);
  });
  input.dispatchEvent(new Event("input"));
  assert.equal(value, "");
  input.value = "2026-12-07T10:00";
  input.dispatchEvent(new Event("input"));
  assert.equal(value, "2026-12-07T10:00");
});

test("entity info requests bubble through the panel with the selected entity", () => {
  const button = new EventTarget();
  let info: CustomEvent | undefined;
  button.addEventListener("hass-more-info", (event) => {
    assert.ok(event instanceof CustomEvent);
    info = event;
  });
  button.addEventListener("click", (event) =>
    openEntityInfo(event, "cover.blind"),
  );
  button.dispatchEvent(new Event("click"));
  assert.ok(info);
  assert.deepEqual(info.detail, { entityId: "cover.blind" });
  assert.equal(info.bubbles, true);
  assert.equal(info.composed, true);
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
