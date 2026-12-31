import assert from "node:assert/strict";
import test from "node:test";
import type { BookingEvent } from "../../lib/types.ts";
import {
  addDays,
  findNearestPromo,
  getCalendarDays,
  getNightInfo,
  getStayNights,
  isRangeAvailable,
  todayYmd,
} from "./booking-utils.ts";

const events: BookingEvent[] = [
  { start: "2027-01-05", end: "2027-01-06", status: "promo", discount: 20 },
  { start: "2027-01-10", end: "2027-01-11", status: "pending", discount: 0 },
  { start: "2027-01-15", end: "2027-01-17", status: "terisi", discount: 0 },
];

test("prefers Terisi, then Pending, then the largest Promo discount", () => {
  assert.deepEqual(getNightInfo("2027-01-04", events), {
    status: "kosong",
    discount: 0,
  });
  assert.deepEqual(getNightInfo("2027-01-05", events), {
    status: "promo",
    discount: 20,
  });
  assert.deepEqual(
    getNightInfo("2027-01-06", [
      ...events,
      { start: "2027-01-06", end: "2027-01-06", status: "promo", discount: 35 },
      { start: "2027-01-06", end: "2027-01-06", status: "pending", discount: 0 },
      { start: "2027-01-06", end: "2027-01-06", status: "terisi", discount: 0 },
    ]),
    { status: "terisi", discount: 0 },
  );
  assert.deepEqual(
    getNightInfo("2027-01-06", [
      { start: "2027-01-06", end: "2027-01-06", status: "promo", discount: 35 },
      { start: "2027-01-06", end: "2027-01-06", status: "promo", discount: 10 },
      { start: "2027-01-06", end: "2027-01-06", status: "pending", discount: 0 },
    ]),
    { status: "pending", discount: 0 },
  );
});

test("treats end as the last night and excludes check-out night", () => {
  assert.deepEqual(getStayNights("2027-01-05", "2027-01-08"), [
    "2027-01-05",
    "2027-01-06",
    "2027-01-07",
  ]);
  assert.deepEqual(getStayNights("2027-01-05", "2027-01-05"), []);
});

test("blocks stays crossing Pending or Terisi nights", () => {
  assert.equal(isRangeAvailable("2027-01-10", "2027-01-11", events), false);
  assert.equal(isRangeAvailable("2027-01-14", "2027-01-16", events), false);
  assert.equal(isRangeAvailable("2027-01-09", "2027-01-12", events), false);
  assert.equal(isRangeAvailable("2027-01-12", "2027-01-15", events), true);
});

test("allows check-out on another guest's check-in day", () => {
  // 2027-01-15 is Terisi, but 2027-01-14 is the only night of this stay.
  assert.equal(isRangeAvailable("2027-01-14", "2027-01-15", events), true);
  // 2027-01-15 is included as a night, so this stay is blocked.
  assert.equal(isRangeAvailable("2027-01-14", "2027-01-16", events), false);
});

test("builds a Monday-first six-week calendar grid", () => {
  const days = getCalendarDays(2027, 0);
  assert.equal(days.length, 42);
  assert.equal(days[0], "2026-12-28");
  assert.equal(days[41], "2027-02-07");
});

test("finds the nearest selectable promo within the 30-day window", () => {
  assert.deepEqual(findNearestPromo("2027-01-04", events), {
    date: "2027-01-05",
    discount: 20,
  });
  assert.deepEqual(findNearestPromo("2027-01-05", events), {
    date: "2027-01-05",
    discount: 20,
  });
  assert.deepEqual(findNearestPromo("2027-01-06", events), {
    date: "2027-01-06",
    discount: 20,
  });
  // No promo after the event ends.
  assert.equal(findNearestPromo("2027-01-07", events), null);
  // Beyond 30 days from today the promo is no longer advertised.
  assert.equal(
    findNearestPromo("2027-01-01", [
      { start: "2027-02-05", end: "2027-02-05", status: "promo", discount: 20 },
    ]),
    null,
  );
  // A promo covered by Terisi is not an available promo night.
  assert.equal(
    findNearestPromo("2027-01-05", [
      { start: "2027-01-05", end: "2027-01-05", status: "promo", discount: 20 },
      { start: "2027-01-05", end: "2027-01-05", status: "terisi", discount: 0 },
    ]),
    null,
  );
});

test("uses Asia/Jakarta date boundaries and calendar arithmetic across months", () => {
  assert.equal(todayYmd(new Date("2026-12-31T18:30:00Z")), "2027-01-01");
  assert.equal(todayYmd(new Date("2026-12-31T16:59:59Z")), "2026-12-31");
  assert.equal(addDays("2027-01-31", 1), "2027-02-01");
});
