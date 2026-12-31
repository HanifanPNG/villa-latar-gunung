import { google } from "googleapis";
import type { BookingEvent, BookingStatus } from "../types";

export type GoogleCalendarEvent = {
  summary?: string | null;
  start?: { date?: string | null; dateTime?: string | null } | null;
  end?: { date?: string | null; dateTime?: string | null } | null;
};

export interface CalendarReader {
  listEvents(): Promise<GoogleCalendarEvent[]>;
}

const DATE_PATTERN = /^(\d{4})-(\d{2})-(\d{2})$/;
const TIME_ZONE = "Asia/Jakarta";
const STATUS_RANK: Record<BookingStatus, number> = { promo: 1, pending: 2, terisi: 3 };

function parseDate(value: string): Date {
  const match = DATE_PATTERN.exec(value);
  if (!match) throw new RangeError(`Tanggal kalender tidak valid: ${value}`);
  const date = new Date(Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3])));
  if (date.toISOString().slice(0, 10) !== value) {
    throw new RangeError(`Tanggal kalender tidak valid: ${value}`);
  }
  return date;
}

function nextDate(value: string): string {
  const date = parseDate(value);
  date.setUTCDate(date.getUTCDate() + 1);
  return date.toISOString().slice(0, 10);
}

function dateFromDateTime(value: string): string {
  const date = new Date(value);
  if (Number.isNaN(date.valueOf())) throw new RangeError(`Waktu kalender tidak valid: ${value}`);
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(date);
}

function datesBetween(start: string, end: string): string[] {
  parseDate(start);
  parseDate(end);
  if (end < start) throw new RangeError("Rentang event kalender tidak valid");
  const dates: string[] = [];
  for (let date = start; date <= end; date = nextDate(date)) dates.push(date);
  return dates;
}

function eventDates(event: GoogleCalendarEvent): string[] {
  const start = event.start?.date ?? (event.start?.dateTime ? dateFromDateTime(event.start.dateTime) : undefined);
  const end = event.end?.date ?? (event.end?.dateTime ? dateFromDateTime(event.end.dateTime) : undefined);
  if (!start || !end) return [];
  // Booking dates are inclusive, including the date supplied by an all-day event's end field.
  return datesBetween(start, end);
}

function classifyTitle(summary: string | null | undefined): { status: BookingStatus; discount: number } {
  const title = summary?.trim() ?? "";
  if (title.toLowerCase() === "terisi") return { status: "terisi", discount: 0 };
  if (title.toLowerCase() === "pending") return { status: "pending", discount: 0 };
  const promo = /^promo\s+(\d+(?:\.\d+)?)$/i.exec(title);
  if (promo) {
    const discount = Number(promo[1]);
    if (discount >= 0 && discount <= 100) return { status: "promo", discount };
  }
  return { status: "terisi", discount: 0 };
}

function mergeDates(cells: Map<string, { status: BookingStatus; discount: number }>): BookingEvent[] {
  const dates = [...cells.keys()].sort();
  const events: BookingEvent[] = [];
  for (const date of dates) {
    const cell = cells.get(date)!;
    const previous = events.at(-1);
    if (
      previous &&
      previous.status === cell.status &&
      previous.discount === cell.discount &&
      nextDate(previous.end) === date
    ) {
      previous.end = date;
    } else {
      events.push({ start: date, end: date, status: cell.status, discount: cell.discount });
    }
  }
  return events;
}

export function bookingEventsFromCalendar(events: GoogleCalendarEvent[]): BookingEvent[] {
  const cells = new Map<string, { status: BookingStatus; discount: number }>();
  for (const event of events) {
    const classification = classifyTitle(event.summary);
    for (const date of eventDates(event)) {
      const current = cells.get(date);
      if (!current || STATUS_RANK[classification.status] > STATUS_RANK[current.status]) {
        cells.set(date, classification);
      } else if (current.status === "promo" && classification.status === "promo") {
        cells.set(date, { status: "promo", discount: Math.max(current.discount, classification.discount) });
      }
    }
  }
  return mergeDates(cells);
}

export function createGoogleCalendarReader(): CalendarReader {
  const calendarId = process.env.GOOGLE_CALENDAR_ID;
  const clientEmail = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL;
  const privateKey = process.env.GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY?.replace(/\\n/g, "\n");
  if (!calendarId || !clientEmail || !privateKey) {
    throw new Error("GOOGLE_CALENDAR_ID, GOOGLE_SERVICE_ACCOUNT_EMAIL, dan GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY wajib diisi");
  }

  const auth = new google.auth.JWT({
    email: clientEmail,
    key: privateKey,
    scopes: ["https://www.googleapis.com/auth/calendar.readonly"],
  });
  const calendar = google.calendar({ version: "v3", auth });
  return {
    async listEvents() {
      const events: GoogleCalendarEvent[] = [];
      let pageToken: string | undefined;
      do {
        const response = await calendar.events.list({
          calendarId,
          maxResults: 2500,
          pageToken,
          showDeleted: false,
          singleEvents: false,
        });
        events.push(...(response.data.items ?? []));
        pageToken = response.data.nextPageToken ?? undefined;
      } while (pageToken);
      return events;
    },
  };
}

export async function readBookingEvents(reader: CalendarReader = createGoogleCalendarReader()): Promise<BookingEvent[]> {
  return bookingEventsFromCalendar(await reader.listEvents());
}
