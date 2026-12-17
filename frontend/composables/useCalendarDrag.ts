import { onUnmounted, type Ref } from "vue";
import { moveEntry, resizeEntry, resizeEntryStart } from "../helpers/time.ts";
import type { Entry } from "../types";

const DAY_HEIGHT = 1056;

export function useCalendarDrag(
  calendar: Ref<HTMLElement | null>,
  update: (entry: Entry) => void,
  edit: (entry: Entry) => void,
  extend: () => void,
  touchEditing: Ref<boolean>,
) {
  let drag: {
    entry: Entry;
    mode: "move" | "start" | "end";
    x: number;
    y: number;
    target: HTMLElement;
    pointerId: number;
    column: number;
  } | null = null;
  let scrollFrame: number | undefined;
  let pointerX = 0;
  let lockedTouch = false;

  function stop(): void {
    const block = drag?.target.closest<HTMLElement>(".event");
    if (block) block.style.transform = "";
    drag = null;
    if (scrollFrame !== undefined) cancelAnimationFrame(scrollFrame);
    scrollFrame = undefined;
  }
  onUnmounted(stop);

  function pointerDown(
    event: PointerEvent,
    entry: Entry,
    mode: "move" | "start" | "end",
    column: number,
    draggable = true,
  ): void {
    lockedTouch = event.pointerType === "touch" && !touchEditing.value;
    if (lockedTouch || !draggable || event.button !== 0) return;
    event.preventDefault();
    event.stopPropagation();
    const target = event.currentTarget as HTMLElement;
    target.setPointerCapture(event.pointerId);
    drag = {
      entry,
      mode,
      x: event.clientX,
      y: event.clientY,
      target,
      pointerId: event.pointerId,
      column,
    };
  }

  function scrollDuringDrag(): void {
    if (!drag || !calendar.value) {
      scrollFrame = undefined;
      return;
    }
    const bounds = calendar.value.getBoundingClientRect();
    if (pointerX < bounds.left + 50) calendar.value.scrollLeft -= 15;
    if (pointerX > bounds.right - 50) {
      if (
        calendar.value.scrollLeft + calendar.value.clientWidth >=
        calendar.value.scrollWidth - 50
      )
        extend();
      calendar.value.scrollLeft += 15;
    }
    scrollFrame = requestAnimationFrame(scrollDuringDrag);
  }

  function pointerMove(event: PointerEvent): void {
    if (!drag || event.pointerId !== drag.pointerId) return;
    pointerX = event.clientX;
    if (scrollFrame === undefined)
      scrollFrame = requestAnimationFrame(scrollDuringDrag);
    if (drag.mode !== "move") return;
    const block = drag.target.closest<HTMLElement>(".event");
    if (block)
      block.style.transform = `translate(${event.clientX - drag.x}px, ${event.clientY - drag.y}px)`;
  }

  function pointerUp(event: PointerEvent): void {
    if (!drag || event.pointerId !== drag.pointerId) return;
    const current = drag;
    const delta = ((event.clientY - current.y) * 1440) / DAY_HEIGHT;
    const columns = Array.from(
      calendar.value?.querySelectorAll(".day-column") ?? [],
    );
    const column = columns.findIndex((item) => {
      const bounds = item.getBoundingClientRect();
      return event.clientX >= bounds.left && event.clientX < bounds.right;
    });
    const dayDelta = column < 0 ? 0 : column - current.column;
    if (
      dayDelta === 0 &&
      Math.abs(delta) < 3 &&
      Math.abs(event.clientX - current.x) < 3
    ) {
      if (current.mode === "move") edit(current.entry);
      stop();
      return;
    }
    const updated =
      current.mode === "start"
        ? resizeEntryStart(current.entry, delta + dayDelta * 1440)
        : current.mode === "end"
          ? resizeEntry(current.entry, delta + dayDelta * 1440)
          : moveEntry(
              current.entry,
              (((current.entry.day + dayDelta) % 7) + 7) % 7,
              current.entry.start + delta,
            );
    stop();
    update(updated);
  }

  function clickEntry(
    event: MouseEvent,
    entry: Entry,
    editOnClick = false,
  ): void {
    if (event.detail === 0 || editOnClick || lockedTouch) edit(entry);
  }

  return {
    pointerDown,
    pointerMove,
    pointerUp,
    pointerCancel: stop,
    clickEntry,
  };
}
