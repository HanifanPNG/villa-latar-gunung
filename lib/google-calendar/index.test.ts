import assert from "node:assert/strict";
import test from "node:test";
import { bookingEventsFromCalendar, readBookingEvents, type CalendarReader } from "./index.ts";

test("maps all-day events inclusively and compresses adjacent dates", () => {
  assert.deepEqual(
    bookingEventsFromCalendar([{ summary: "Pending", start: { date: "2027-01-05" }, end: { date: "2027-01-07" } }]),
    [{ start: "2027-01-05", end: "2027-01-07", status: "pending", discount: 0 }],
  );
});

test("timed events cover every Jakarta date and unknown titles are occupied", () => {
  assert.deepEqual(
    bookingEventsFromCalendar([
      {
        summary: "maintenance",
        start: { dateTime: "2027-01-04T23:00:00Z" },
        end: { dateTime: "2027-01-06T01:00:00Z" },
      },
    ]),
    [{ start: "2027-01-05", end: "2027-01-06", status: "terisi", discount: 0 }],
  );
});

test("resolves occupied overlaps before pending and largest promo wins", () => {
  assert.deepEqual(
    bookingEventsFromCalendar([
      { summary: "Promo 10", start: { date: "2027-01-10" }, end: { date: "2027-01-12" } },
      { summary: "Promo 25", start: { date: "2027-01-11" }, end: { date: "2027-01-11" } },
      { summary: "Pending", start: { date: "2027-01-12" }, end: { date: "2027-01-13" } },
      { summary: "Terisi", start: { date: "2027-01-13" }, end: { date: "2027-01-13" } },
    ]),
    [
      { start: "2027-01-10", end: "2027-01-10", status: "promo", discount: 10 },
      { start: "2027-01-11", end: "2027-01-11", status: "promo", discount: 25 },
      { start: "2027-01-12", end: "2027-01-12", status: "pending", discount: 0 },
      { start: "2027-01-13", end: "2027-01-13", status: "terisi", discount: 0 },
    ],
  );
});

test("reads through the narrow fakeable calendar interface", async () => {
  const reader: CalendarReader = {
    async listEvents() {
      return [{ summary: "Promo 20", start: { date: "2027-02-01" }, end: { date: "2027-02-01" } }];
    },
  };
  assert.deepEqual(await readBookingEvents(reader), [{ start: "2027-02-01", end: "2027-02-01", status: "promo", discount: 20 }]);
});
