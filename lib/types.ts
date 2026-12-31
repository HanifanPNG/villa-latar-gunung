export type BookingStatus = "terisi" | "pending" | "promo";

export type BookingEvent = {
  /** YYYY-MM-DD; malam pertama, inklusif. */
  start: string;
  /** YYYY-MM-DD; malam terakhir, inklusif. */
  end: string;
  status: BookingStatus;
  /** Persen diskon; 0 jika bukan promo. */
  discount: number;
};

export type BookingResponse = {
  ok: boolean;
  events: BookingEvent[];
};
