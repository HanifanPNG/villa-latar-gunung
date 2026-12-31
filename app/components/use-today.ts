"use client";

import { useSyncExternalStore } from "react";
import { todayYmd } from "./booking-utils";

function subscribeToday() {
  return () => {};
}

function getTodaySnapshot(): string | null {
  return todayYmd();
}

function getServerTodaySnapshot(): string | null {
  return null;
}

/** Today's YYYY-MM-DD date in Asia/Jakarta, or null during server rendering. */
export function useTodayJakarta(): string | null {
  return useSyncExternalStore(
    subscribeToday,
    getTodaySnapshot,
    getServerTodaySnapshot,
  );
}
