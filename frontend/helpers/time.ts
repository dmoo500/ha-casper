import type { Entry } from "../types";

export const MAX_DURATION = 52 * 7 * 1440;
export const CALENDAR_DAYS = 53 * 7;

export function durationFields(minutes: number) {
  return {
    days: Math.floor(minutes / 1440),
    hours: Math.floor((minutes % 1440) / 60),
    minutes: minutes % 60,
  };
}

export function durationMinutes(value: unknown): number | null {
  if (typeof value !== "object" || value === null) return null;
  const fields = value as Record<string, unknown>;
  const parts = ["days", "hours", "minutes"].map((unit) =>
    fields[unit] === undefined ? 0 : fields[unit],
  );
  if (
    !parts.every(
      (part): part is number =>
        typeof part === "number" && Number.isSafeInteger(part) && part >= 0,
    ) ||
    (fields.seconds !== undefined && fields.seconds !== 0) ||
    (fields.milliseconds !== undefined && fields.milliseconds !== 0)
  )
    return null;
  const [days = 0, hours = 0, minutes = 0] = parts;
  const total = days * 1440 + hours * 60 + minutes;
  return total >= 1 && total <= MAX_DURATION ? total : null;
}

export function currentCalendarTime(now: Date, timeZone: string) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone,
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(now);
  const value = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((part) => part.type === type)?.value;
  const day = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].indexOf(
    value("weekday") ?? "",
  );
  const hour = Number(value("hour"));
  const minute = Number(value("minute"));
  if (day < 0 || !Number.isInteger(hour) || !Number.isInteger(minute))
    throw new Error("Unable to determine current calendar time");
  return { day, minute: hour * 60 + minute };
}

export interface CalendarSegment {
  entry: Entry;
  start: number;
  duration: number;
  first: boolean;
  last: boolean;
}

export interface PositionedSegment extends CalendarSegment {
  lane: number;
  lanes: number;
}

export function layoutCalendarSegments(
  segments: CalendarSegment[],
  minimumDuration = 30,
): PositionedSegment[] {
  const sorted = [...segments].sort(
    (a, b) => a.start - b.start || a.entry.id.localeCompare(b.entry.id),
  );
  const result: PositionedSegment[] = [];
  let group: PositionedSegment[] = [];
  let laneEnds: number[] = [];
  let groupEnd = -1;
  const finishGroup = () => {
    for (const segment of group) segment.lanes = laneEnds.length;
    result.push(...group);
    group = [];
    laneEnds = [];
  };
  for (const segment of sorted) {
    if (segment.start >= groupEnd && group.length) finishGroup();
    const end = segment.start + Math.max(segment.duration, minimumDuration);
    let lane = laneEnds.findIndex(
      (previousEnd) => previousEnd <= segment.start,
    );
    if (lane === -1) lane = laneEnds.length;
    laneEnds[lane] = end;
    group.push({ ...segment, lane, lanes: 1 });
    groupEnd = Math.max(group.length === 1 ? -1 : groupEnd, end);
  }
  finishGroup();
  return result;
}

export function calendarWeekSpans(visibleDays: number): number[] {
  return Array.from({ length: Math.ceil(visibleDays / 7) }, (_, index) =>
    Math.min(7, visibleDays - index * 7),
  );
}

export function calendarSegments(
  entries: Entry[],
  visibleDays = CALENDAR_DAYS,
): CalendarSegment[][] {
  const days: CalendarSegment[][] = Array.from(
    { length: visibleDays },
    () => [],
  );
  for (const entry of entries) {
    let remaining = entry.duration;
    let day = entry.day;
    let start = entry.start;
    while (remaining > 0 && day < days.length) {
      const duration = Math.min(1440 - start, remaining);
      days[day]?.push({
        entry,
        start,
        duration,
        first: day === entry.day,
        last: duration === remaining,
      });
      remaining -= duration;
      day++;
      start = 0;
    }
  }
  return days;
}

export function parseTime(value: string): number | null {
  const match = /^(\d{2}):(\d{2})(?::00)?$/.exec(value);
  if (!match) return null;
  const hour = Number(match[1]);
  const minute = Number(match[2]);
  return hour < 24 && minute < 60 ? hour * 60 + minute : null;
}

export function formatTime(minutes: number): string {
  const dayMinutes = ((minutes % 1440) + 1440) % 1440;
  return `${String(Math.floor(dayMinutes / 60)).padStart(2, "0")}:${String(dayMinutes % 60).padStart(2, "0")}`;
}

export function moveEntry(entry: Entry, day: number, minute: number): Entry {
  return {
    ...entry,
    day,
    start: Math.max(0, Math.min(1439, Math.round(minute / 5) * 5)),
  };
}

export function resizeEntry(entry: Entry, deltaMinutes: number): Entry {
  return {
    ...entry,
    duration: Math.max(
      1,
      Math.min(
        MAX_DURATION,
        Math.round((entry.duration + deltaMinutes) / 5) * 5,
      ),
    ),
  };
}

export function resizeEntryStart(entry: Entry, deltaMinutes: number): Entry {
  const delta = Math.max(
    entry.duration - MAX_DURATION,
    Math.min(entry.duration - 1, Math.round(deltaMinutes / 5) * 5),
  );
  const start = entry.day * 1440 + entry.start + delta;
  const week = 7 * 1440;
  const normalized = ((start % week) + week) % week;
  return {
    ...entry,
    day: Math.floor(normalized / 1440),
    start: normalized % 1440,
    duration: entry.duration - delta,
  };
}
