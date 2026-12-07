export function selectedEntity(event: Event): string {
  if (
    !("detail" in event) ||
    typeof event.detail !== "object" ||
    event.detail === null ||
    !("value" in event.detail)
  ) {
    throw new TypeError("Entity selector event has no value");
  }
  const selected: unknown = event.detail.value;
  if (typeof selected !== "string" && selected !== undefined) {
    throw new TypeError("Entity selector returned an invalid value");
  }
  return selected ?? "";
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
