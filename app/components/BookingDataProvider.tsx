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
          throw new Error(`HTTP ${response.status}`);
        }
        const data: unknown = await response.json();
        if (!isBookingResponse(data) || !data.ok) {
          throw new Error("Respons booking tidak valid");
        }
        setState({ status: "ready", events: data.events });
      } catch (error) {
        if (controller.signal.aborted) return;
        console.error("Gagal memuat ketersediaan:", error);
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
