import type { BookingEvent, BookingStatus } from "../../lib/types";

export type NightStatus = BookingStatus | "kosong";

export type NightInfo = {
  status: NightStatus;
  discount: number;
};

const DATE_PATTERN = /^(\d{4})-(\d{2})-(\d{2})$/;

/** Parse a YYYY-MM-DD calendar date as UTC midnight. */
export function parseYmd(ymd: string): Date {
  const match = DATE_PATTERN.exec(ymd);
  if (!match) {
    throw new RangeError(`Tanggal tidak valid: ${ymd}`);
  }

  const date = new Date(
    Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3])),
  );
  if (
    date.getUTCFullYear() !== Number(match[1]) ||
    date.getUTCMonth() !== Number(match[2]) - 1 ||
    date.getUTCDate() !== Number(match[3])
  ) {
    throw new RangeError(`Tanggal tidak valid: ${ymd}`);
  }

  return date;
}

export function formatYmd(date: Date): string {
  const year = String(date.getUTCFullYear()).padStart(4, "0");
  const month = String(date.getUTCMonth() + 1).padStart(2, "0");
  const day = String(date.getUTCDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function addDays(ymd: string, days: number): string {
  const date = parseYmd(ymd);
  date.setUTCDate(date.getUTCDate() + days);
  return formatYmd(date);
}

/** Today's date in the villa's timezone (Asia/Jakarta), as YYYY-MM-DD. */
export function todayYmd(
  now: Date = new Date(),
  timeZone: string = "Asia/Jakarta",
): string {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(now);
  const part = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((item) => item.type === type)?.value ?? "";
  return `${part("year")}-${part("month")}-${part("day")}`;
}

export function formatDisplayDate(ymd: string): string {
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(parseYmd(ymd));
}

/**
 * Status of one night. When events overlap, Terisi wins, then Pending, then
 * Promo; for multiple promos the largest discount applies.
 */
export function getNightInfo(
  ymd: string,
  events: readonly BookingEvent[],
): NightInfo {
  let occupied = false;
  let pending = false;
  let hasPromo = false;
  let promoDiscount = 0;

  for (const event of events) {
    if (ymd < event.start || ymd > event.end) continue;

    if (event.status === "terisi") {
      occupied = true;
    } else if (event.status === "pending") {
      pending = true;
    } else if (event.status === "promo") {
      hasPromo = true;
      promoDiscount = Math.max(promoDiscount, event.discount);
    }
  }

  if (occupied) return { status: "terisi", discount: 0 };
  if (pending) return { status: "pending", discount: 0 };
  if (hasPromo) return { status: "promo", discount: promoDiscount };
  return { status: "kosong", discount: 0 };
}

/** Nights between check-in (inclusive) and check-out (exclusive). */
export function getStayNights(checkIn: string, checkOut: string): string[] {
  try {
    if (checkOut <= checkIn) return [];
    const nights: string[] = [];
    for (
      let night = checkIn;
      night < checkOut;
      night = addDays(night, 1)
    ) {
      nights.push(night);
    }
    return nights;
  } catch {
    return [];
  }
}

/**
 * A stay is available when check-out is after check-in and none of its nights
 * is Pending or Terisi. The check-out day itself is not a night, so it may fall
 * on another guest's check-in day.
 */
export function isRangeAvailable(
  checkIn: string,
  checkOut: string,
  events: readonly BookingEvent[],
): boolean {
  try {
    if (checkOut <= checkIn) return false;
    const nights = getStayNights(checkIn, checkOut);
    if (nights.length === 0) return false;
    return nights.every((night) => {
      const { status } = getNightInfo(night, events);
      return status !== "pending" && status !== "terisi";
    });
  } catch {
    return false;
  }
}

export const PROMO_LOOKAHEAD_DAYS = 30;

/**
 * Find the nearest night within the lookahead window that is a selectable
 * promo night (not covered by Terisi or Pending).
 */
export function findNearestPromo(
  today: string,
  events: readonly BookingEvent[],
  windowDays: number = PROMO_LOOKAHEAD_DAYS,
): { date: string; discount: number } | null {
  try {
    for (let offset = 0; offset < windowDays; offset += 1) {
      const date = addDays(today, offset);
      const info = getNightInfo(date, events);
      if (info.status === "promo") {
        return { date, discount: info.discount };
      }
    }
  } catch {
    return null;
  }
  return null;
}

/** 42 calendar days (6 weeks), Monday first, covering the given month. */
export function getCalendarDays(year: number, monthIndex: number): string[] {
  const first = new Date(Date.UTC(year, monthIndex, 1));
  const firstYmd = formatYmd(first);
  const offset = (first.getUTCDay() + 6) % 7;
  const gridStart = addDays(firstYmd, -offset);
  return Array.from({ length: 42 }, (_, index) => addDays(gridStart, index));
}
