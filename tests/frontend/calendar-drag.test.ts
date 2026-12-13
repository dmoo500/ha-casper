import { strict as assert } from "node:assert";
import { test } from "node:test";
import { createRenderer, ref } from "vue";
import { useCalendarDrag } from "../../frontend/composables/useCalendarDrag.ts";
import type { Entry } from "../../frontend/types.ts";

const entry: Entry = {
  id: "example",
  entity_id: "light.example",
  day: 0,
  start: 330,
  duration: 120,
  jitter: 0,
  probability: 100,
  enabled: true,
  mode: "power",
  end_action: "off",
  script: "",
  media_id: "",
  media_type: "",
};

function setup() {
  const updates: Entry[] = [];
  const edits: Entry[] = [];
  const touchEditing = ref(false);
  let drag!: ReturnType<typeof useCalendarDrag>;
  const renderer = createRenderer({
    patchProp() {},
    insert() {},
    remove() {},
    createElement: () => ({}),
    createText: () => ({}),
    createComment: () => ({}),
    setText() {},
    setElementText() {},
    parentNode: () => null,
    nextSibling: () => null,
  });
  const app = renderer.createApp({
    setup() {
      drag = useCalendarDrag(
        ref(null),
        (value) => updates.push(value),
        (value) => edits.push(value),
        () => {},
        touchEditing,
      );
      return () => null;
    },
  });
  app.mount({});
  return { drag, touchEditing, updates, edits, unmount: () => app.unmount() };
}

function pointer(pointerType: string, y: number) {
  const target = {
    captured: false,
    setPointerCapture() {
      this.captured = true;
    },
    closest: () => null,
  };
  const event = new Event("pointer", { cancelable: true });
  Object.defineProperties(event, {
    pointerType: { value: pointerType },
    pointerId: { value: 1 },
    button: { value: 0 },
    clientX: { value: 100 },
    clientY: { value: y },
    currentTarget: { value: target },
  });
  return { event: event as PointerEvent, target };
}

function click(detail: number) {
  return Object.assign(new Event("click"), { detail }) as MouseEvent;
}

test("locked touch gestures never start a drag; taps open entries", () => {
  const { drag, updates, edits, unmount } = setup();
  for (const mode of ["move", "start", "end"] as const) {
    const down = pointer("touch", 100);
    drag.pointerDown(down.event, entry, mode, 0);
    assert.equal(down.event.defaultPrevented, false);
    assert.equal(down.target.captured, false);
    drag.pointerUp(pointer("touch", 144).event);
    drag.clickEntry(click(1), entry);
  }
  assert.equal(updates.length, 0);
  assert.deepEqual(edits, [entry, entry, entry]);
  unmount();
});

test("unlocked touch can move and resize entries, then be locked again", () => {
  const { drag, touchEditing, updates, edits, unmount } = setup();
  touchEditing.value = true;
  for (const mode of ["move", "start", "end"] as const) {
    const down = pointer("touch", 100);
    drag.pointerDown(down.event, entry, mode, 0);
    assert.equal(down.event.defaultPrevented, true);
    assert.equal(down.target.captured, true);
    drag.pointerUp(pointer("touch", 144).event);
  }
  assert.deepEqual(
    updates.map(({ start, duration }) => [start, duration]),
    [
      [390, 120],
      [390, 60],
      [330, 180],
    ],
  );
  touchEditing.value = false;
  const down = pointer("touch", 100);
  drag.pointerDown(down.event, entry, "move", 0);
  drag.pointerUp(pointer("touch", 144).event);
  drag.clickEntry(click(1), entry);
  assert.equal(down.event.defaultPrevented, false);
  assert.equal(updates.length, 3);
  assert.deepEqual(edits, [entry]);
  unmount();
});

test("mouse dragging and keyboard editing remain available while touch is locked", () => {
  const { drag, updates, edits, unmount } = setup();
  const down = pointer("mouse", 100);
  drag.pointerDown(down.event, entry, "move", 0);
  drag.pointerUp(pointer("mouse", 144).event);
  assert.equal(updates[0]?.start, 390);
  drag.clickEntry(click(1), entry);
  assert.equal(edits.length, 0);
  drag.clickEntry(click(0), entry);
  assert.deepEqual(edits, [entry]);
  unmount();
});
