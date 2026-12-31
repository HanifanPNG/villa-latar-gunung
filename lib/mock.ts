import type { BookingResponse } from "./types";

export const mockBooking: BookingResponse = {
  ok: true,
  events: [
    { start: "2027-01-05", end: "2027-01-06", status: "promo", discount: 20 },
    { start: "2027-01-10", end: "2027-01-11", status: "pending", discount: 0 },
    { start: "2027-01-15", end: "2027-01-17", status: "terisi", discount: 0 },
  ],
};
