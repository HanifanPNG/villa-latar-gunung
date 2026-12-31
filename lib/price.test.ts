import assert from "node:assert/strict";
import test from "node:test";
import { hitungHarga } from "./price.ts";

const rates = { weekday: 100_000, weekend: 150_000 };

test("uses weekday and weekend rates per night, excluding checkout", () => {
  assert.equal(hitungHarga("2027-01-07", "2027-01-11", [], rates), 500_000);
});

test("applies promo independently to mixed normal and promo nights", () => {
  assert.equal(
    hitungHarga(
      "2027-01-07",
      "2027-01-11",
      [{ start: "2027-01-08", end: "2027-01-09", status: "promo", discount: 20 }],
      rates,
    ),
    450_000,
  );
});

test("uses the greatest discount when promo events overlap", () => {
  assert.equal(
    hitungHarga(
      "2027-01-08",
      "2027-01-09",
      [
        { start: "2027-01-08", end: "2027-01-08", status: "promo", discount: 10 },
        { start: "2027-01-08", end: "2027-01-08", status: "promo", discount: 25 },
      ],
      rates,
    ),
    75_000,
  );
});

test("handles date boundaries and rejects an empty or reversed stay", () => {
  assert.equal(hitungHarga("2027-01-09", "2027-01-10", [], rates), 150_000);
  assert.throws(() => hitungHarga("2027-01-10", "2027-01-10", [], rates), RangeError);
  assert.throws(() => hitungHarga("2027-01-11", "2027-01-10", [], rates), RangeError);
});

test("treats date-only values as Asia/Jakarta calendar dates", () => {
  const originalTimezone = process.env.TZ;
  process.env.TZ = "America/Los_Angeles";
  try {
    assert.equal(hitungHarga("2027-01-10", "2027-01-11", [], rates), 150_000);
    assert.equal(
      hitungHarga(
        "2027-01-10",
        "2027-01-11",
        [{ start: "2027-01-10", end: "2027-01-10", status: "promo", discount: 20 }],
        rates,
      ),
      120_000,
    );
  } finally {
    if (originalTimezone === undefined) delete process.env.TZ;
    else process.env.TZ = originalTimezone;
  }
});
