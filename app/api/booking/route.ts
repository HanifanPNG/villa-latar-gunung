import { cacheLife } from "next/cache";
import { connection } from "next/server";
import { readBookingEvents } from "@/lib/google-calendar";
import type { BookingResponse } from "@/lib/types";

async function getCachedBookingEvents() {
  "use cache";
  cacheLife({ stale: 300, revalidate: 300, expire: 600 });

  return readBookingEvents();
}

export async function GET(): Promise<Response> {
  await connection();

  try {
    const response: BookingResponse = { ok: true, events: await getCachedBookingEvents() };
    return Response.json(response);
  } catch {
    const response: BookingResponse = { ok: false, events: [] };
    return Response.json(response);
  }
}
