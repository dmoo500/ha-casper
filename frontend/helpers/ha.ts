export function eventValue(event: Event): unknown {
  if (
    !("detail" in event) ||
    typeof event.detail !== "object" ||
    event.detail === null ||
    !("value" in event.detail)
  ) {
    throw new TypeError("Home Assistant event has no value");
  }
  return event.detail.value;
}

export function selectedEntity(event: Event): string {
  const selected = eventValue(event);
  if (typeof selected !== "string" && selected !== undefined) {
    throw new TypeError("Entity selector returned an invalid value");
  }
  return selected ?? "";
}

export function checkedValue(event: Event): boolean {
  const target = event.currentTarget;
  if (
    !target ||
    !("checked" in target) ||
    typeof target.checked !== "boolean"
  ) {
    throw new TypeError("Home Assistant checkbox event has no checked state");
  }
  return target.checked;
}

export function inputValue(event: Event): string {
  const target = event.currentTarget;
  if (!target || !("value" in target)) {
    throw new TypeError("Home Assistant input event has no value");
  }
  if (target.value === undefined || target.value === null) return "";
  if (typeof target.value !== "string") {
    throw new TypeError("Home Assistant input returned an invalid value");
  }
  return target.value;
}

export function openEntityInfo(event: Event, entityId: string): void {
  if (!event.currentTarget) throw new Error("Entity info button is missing");
  event.currentTarget.dispatchEvent(
    new CustomEvent("hass-more-info", {
      detail: { entityId },
      bubbles: true,
      composed: true,
    }),
  );
}

export function createId(): string {
  const bytes = crypto.getRandomValues(new Uint8Array(16));
  bytes[6] = (bytes[6] & 0x0f) | 0x40;
  bytes[8] = (bytes[8] & 0x3f) | 0x80;
  const hex = Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0"));
  return `${hex.slice(0, 4).join("")}-${hex.slice(4, 6).join("")}-${hex.slice(6, 8).join("")}-${hex.slice(8, 10).join("")}-${hex.slice(10).join("")}`;
}
