"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import type {
  BookingEvent,
  BookingResponse,
  BookingStatus,
} from "../../lib/types";

export type BookingDataState = {
  status: "loading" | "ready" | "error";
  events: BookingEvent[];
};

const BookingDataContext = createContext<BookingDataState | null>(null);

const VALID_STATUSES: readonly BookingStatus[] = [
  "terisi",
  "pending",
  "promo",
];

function isBookingEvent(value: unknown): value is BookingEvent {
  if (!value || typeof value !== "object") return false;
  const event = value as Record<string, unknown>;
  return (
    typeof event.start === "string" &&
    typeof event.end === "string" &&
    typeof event.discount === "number" &&
    Number.isFinite(event.discount) &&
    VALID_STATUSES.includes(event.status as BookingStatus)
  );
}

function isBookingResponse(value: unknown): value is BookingResponse {
  if (!value || typeof value !== "object") return false;
  const response = value as Record<string, unknown>;
  return (
    typeof response.ok === "boolean" &&
    Array.isArray(response.events) &&
    response.events.every(isBookingEvent)
  );
}

export function BookingDataProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<BookingDataState>({
    status: "loading",
    events: [],
  });

  useEffect(() => {
    const controller = new AbortController();

    async function loadBooking() {
      try {
        const response = await fetch("/api/booking", {
          cache: "no-store",
          signal: controller.signal,
        });
        if (!response.ok) {
          // HTTP non-2xx: jaringan/error server -> state error tanpa console.error
          setState({ status: "error", events: [] });
          return;
        }
        const data: unknown = await response.json();
        // Validasi bentuk respons
        if (!isBookingResponse(data)) {
          // Bentuk respons tidak valid (bukan { ok: boolean, events: BookingEvent[] })
          setState({ status: "error", events: [] });
          return;
        }
        // Bentuk valid: { ok: boolean, events: BookingEvent[] }
        if (data.ok) {
          setState({ status: "ready", events: data.events });
        } else {
          // ok: false adalah fallback yang sah (mis. Google Calendar gagal dibaca)
          // Masuk ke state error tanpa throw dan tanpa console.error
          setState({ status: "error", events: [] });
        }
      } catch {
        if (controller.signal.aborted) return;
        // Error jaringan, JSON rusak, atau error tak terduga -> state error tanpa console.error
        setState({ status: "error", events: [] });
      }
    }

    loadBooking();
    return () => controller.abort();
  }, []);

  return (
    <BookingDataContext.Provider value={state}>
      {children}
    </BookingDataContext.Provider>
  );
}

export function useBookingData(): BookingDataState {
  const context = useContext(BookingDataContext);
  if (!context) {
    throw new Error(
      "useBookingData harus dipakai di dalam BookingDataProvider",
    );
  }
  return context;
}
