import type { BookingEvent } from "./types";

export type NightlyRates = {
  weekday: number;
  weekend: number;
};

const DATE_PATTERN = /^(\d{4})-(\d{2})-(\d{2})$/;

/** Parse a calendar date without letting the host timezone change its day. */
function toDate(checkDate: string): Date {
  const match = DATE_PATTERN.exec(checkDate);
  if (!match) {
    throw new RangeError(`Tanggal tidak valid: ${checkDate}`);
  }

  const date = new Date(Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3])));
  if (
    date.getUTCFullYear() !== Number(match[1]) ||
    date.getUTCMonth() !== Number(match[2]) - 1 ||
    date.getUTCDate() !== Number(match[3])
  ) {
    throw new RangeError(`Tanggal tidak valid: ${checkDate}`);
  }

  return date;
}

function assertRate(rate: number, name: string): void {
  if (!Number.isFinite(rate) || rate < 0) {
    throw new RangeError(`${name} harus berupa angka non-negatif`);
  }
}

function discountForNight(night: Date, events: BookingEvent[]): number {
  const date = night.toISOString().slice(0, 10);
  return events.reduce((largest, event) => {
    if (event.status !== "promo") return largest;
    const start = toDate(event.start);
    const end = toDate(event.end);
    if (end < start) throw new RangeError("Rentang event tidak valid");
    if (!Number.isFinite(event.discount) || event.discount < 0 || event.discount > 100) {
      throw new RangeError("Diskon harus berada di antara 0 dan 100");
    }
    return date >= event.start && date <= event.end
      ? Math.max(largest, event.discount)
      : largest;
  }, 0);
}

export function hitungHarga(
  checkIn: string,
  checkOut: string,
  events: BookingEvent[],
  rates: NightlyRates,
): number {
  const firstNight = toDate(checkIn);
  const lastNight = toDate(checkOut);
  if (lastNight <= firstNight) {
    throw new RangeError("Check-out harus setelah check-in");
  }
  assertRate(rates.weekday, "Tarif hari biasa");
  assertRate(rates.weekend, "Tarif akhir pekan");

  let total = 0;
  for (const night = new Date(firstNight); night < lastNight; night.setUTCDate(night.getUTCDate() + 1)) {
    const baseRate = [0, 6].includes(night.getUTCDay()) ? rates.weekend : rates.weekday;
    const discount = discountForNight(night, events);
    total += baseRate * (100 - discount) / 100;
  }

  return total;
}
