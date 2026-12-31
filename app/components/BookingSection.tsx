"use client";

import { useMemo, useState, type FormEvent } from "react";
import { hitungHarga } from "../../lib/price";
import type { BookingEvent } from "../../lib/types";
import { getWhatsAppUrl, SITE_CONFIG } from "../site-config";
import { useBookingData } from "./BookingDataProvider";
import {
  addDays,
  formatDisplayDate,
  getCalendarDays,
  getNightInfo,
  getStayNights,
  isRangeAvailable,
  parseYmd,
} from "./booking-utils";
import { EXAMPLE_NIGHTLY_RATES, formatRupiah } from "./pricing-placeholder";
import { useTodayJakarta } from "./use-today";

const WEEKDAY_LABELS = ["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"] as const;
const MONTH_LABELS = [
  "Januari",
  "Februari",
  "Maret",
  "April",
  "Mei",
  "Juni",
  "Juli",
  "Agustus",
  "September",
  "Oktober",
  "November",
  "Desember",
] as const;

/** Sample limit until the owner confirms the real capacity. */
const EXAMPLE_MAX_GUESTS = 12;

function initialVisibleMonth(events: readonly BookingEvent[], today: string) {
  const upcoming = events
    .map((event) => event.start)
    .filter((start) => start >= today)
    .sort()[0];
  try {
    const base = parseYmd(upcoming ?? today);
    return {
      year: base.getUTCFullYear(),
      monthIndex: base.getUTCMonth(),
    };
  } catch {
    const base = parseYmd(today);
    return {
      year: base.getUTCFullYear(),
      monthIndex: base.getUTCMonth(),
    };
  }
}

export function BookingSection() {
  const { status, events } = useBookingData();
  const today = useTodayJakarta();

  if (status === "error") {
    return <BookingFallback />;
  }

  if (status === "loading" || !today) {
    return (
      <section
        id="booking"
        aria-labelledby="booking-title"
        className="scroll-mt-20 rounded-3xl border border-stone-200/90 bg-white p-6 shadow-xs sm:p-10"
      >
        <div className="space-y-2 border-b border-stone-200 pb-6">
          <p className="text-xs font-semibold tracking-wider text-emerald-800 uppercase">
            Ketersediaan &amp; Pemesanan
          </p>
          <h2
            id="booking-title"
            className="text-2xl font-semibold tracking-tight text-stone-900 sm:text-3xl"
          >
            Booking &amp; Kalender
          </h2>
        </div>
        <p role="status" className="mt-6 text-sm text-stone-600">
          Memuat kalender ketersediaan…
        </p>
      </section>
    );
  }

  return <BookingContent events={events} today={today} />;
}

function BookingFallback() {
  const whatsappUrl = getWhatsAppUrl();

  return (
    <section
      id="booking"
      aria-labelledby="booking-title"
      className="scroll-mt-20 rounded-3xl border border-stone-200/90 bg-white p-6 shadow-xs sm:p-10"
    >
      <div className="space-y-2 border-b border-stone-200 pb-6">
        <p className="text-xs font-semibold tracking-wider text-emerald-800 uppercase">
          Ketersediaan &amp; Pemesanan
        </p>
        <h2
          id="booking-title"
          className="text-2xl font-semibold tracking-tight text-stone-900 sm:text-3xl"
        >
          Booking &amp; Kalender
        </h2>
      </div>

      <div
        role="alert"
        className="mt-6 rounded-2xl border border-amber-200 bg-amber-50/80 p-5 sm:p-6"
      >
        <h3 className="text-base font-semibold text-amber-950">
          Ketersediaan belum dapat dimuat
        </h3>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-amber-950/85">
          Status kalender sedang tidak tersedia. Kami tidak menampilkan tanggal
          sebagai kosong agar tidak menyesatkan. Silakan cek ketersediaan
          langsung via WhatsApp; perkiraan harga memakai tarif normal.
        </p>

        <dl className="mt-4 grid gap-2 text-sm sm:grid-cols-2">
          <div className="rounded-xl border border-amber-200 bg-white px-4 py-3">
            <dt className="text-xs font-medium text-stone-500">
              Tarif normal hari biasa
            </dt>
            <dd className="mt-0.5 font-semibold text-stone-900">
              {formatRupiah(EXAMPLE_NIGHTLY_RATES.weekday)} / malam
            </dd>
          </div>
          <div className="rounded-xl border border-amber-200 bg-white px-4 py-3">
            <dt className="text-xs font-medium text-stone-500">
              Tarif normal akhir pekan
            </dt>
            <dd className="mt-0.5 font-semibold text-stone-900">
              {formatRupiah(EXAMPLE_NIGHTLY_RATES.weekend)} / malam
            </dd>
          </div>
        </dl>

        {whatsappUrl ? (
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center justify-center rounded-full bg-[#15803D] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#166534] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-950"
          >
            Cek Ketersediaan via WhatsApp
          </a>
        ) : (
          <p className="mt-4 text-sm text-amber-900">
            Nomor WhatsApp resmi belum dikonfigurasi. Silakan hubungi pemilik
            villa melalui kontak yang tersedia.
          </p>
        )}
      </div>
    </section>
  );
}

function BookingContent({
  events,
  today,
}: {
  events: readonly BookingEvent[];
  today: string;
}) {
  const [visibleMonth, setVisibleMonth] = useState(() =>
    initialVisibleMonth(events, today),
  );
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState(2);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [attempted, setAttempted] = useState(false);
  const [calendarError, setCalendarError] = useState("");
  const [pendingDate, setPendingDate] = useState<string | null>(null);

  const visibleMonthKey = `${visibleMonth.year}-${String(
    visibleMonth.monthIndex + 1,
  ).padStart(2, "0")}`;
  const currentMonthKey = today.slice(0, 7);
  const calendarDays = useMemo(
    () => getCalendarDays(visibleMonth.year, visibleMonth.monthIndex),
    [visibleMonth],
  );

  const checkInError =
    checkIn && checkIn < today
      ? "Tanggal check-in tidak boleh di hari yang sudah lewat."
      : "";

  const stayError = useMemo(() => {
    if (checkInError) return checkInError;
    if (!checkIn || !checkOut) return "";
    if (checkOut <= checkIn) {
      return "Tanggal check-out harus setelah tanggal check-in.";
    }
    if (!isRangeAvailable(checkIn, checkOut, events)) {
      return "Rentang menginap tidak boleh melewati malam Pending atau Terisi.";
    }
    return "";
  }, [checkInError, checkIn, checkOut, events]);

  const validStay = Boolean(checkIn && checkOut && !stayError);
  const nights = useMemo(
    () => (validStay ? getStayNights(checkIn, checkOut) : []),
    [validStay, checkIn, checkOut],
  );

  const priceSummary = useMemo(() => {
    if (!validStay) return null;
    try {
      const total = hitungHarga(
        checkIn,
        checkOut,
        [...events],
        EXAMPLE_NIGHTLY_RATES,
      );
      const normalTotal = hitungHarga(
        checkIn,
        checkOut,
        [],
        EXAMPLE_NIGHTLY_RATES,
      );
      return { total, savings: normalTotal - total };
    } catch {
      return null;
    }
  }, [validStay, checkIn, checkOut, events]);

  const guestsValid =
    Number.isInteger(guests) && guests >= 1 && guests <= EXAMPLE_MAX_GUESTS;
  const guestsError = !guestsValid
    ? `Jumlah tamu harus antara 1 dan ${EXAMPLE_MAX_GUESTS} orang (kapasitas contoh).`
    : "";

  const phoneDigits = phone.replace(/\D/g, "");
  const nameError =
    attempted && name.trim() === "" ? "Nama wajib diisi." : "";
  const phoneError =
    attempted && phoneDigits.length < 9
      ? "Nomor WhatsApp wajib diisi dengan nomor yang valid."
      : "";
  const missingDatesError =
    attempted && (!checkIn || !checkOut)
      ? "Pilih tanggal check-in dan check-out terlebih dahulu."
      : "";

  const canBook = Boolean(
    validStay &&
      guestsValid &&
      name.trim() !== "" &&
      phoneDigits.length >= 9 &&
      priceSummary,
  );

  const waMessage = useMemo(() => {
    if (!canBook || !priceSummary) return "";
    return [
      `Halo, saya ${name.trim()} ingin booking ${SITE_CONFIG.name}.`,
      `Check-in: ${formatDisplayDate(checkIn)}`,
      `Check-out: ${formatDisplayDate(checkOut)}`,
      `Tamu: ${guests} orang`,
      `Perkiraan total: ${formatRupiah(priceSummary.total)}`,
      `Nomor WA: ${phone.trim()}`,
    ].join("\n");
  }, [canBook, priceSummary, name, checkIn, checkOut, guests, phone]);

  const waUrl = waMessage ? getWhatsAppUrl(waMessage) : null;
  const bookingConfigError =
    attempted && canBook && !waUrl
      ? "Nomor WhatsApp resmi belum dikonfigurasi. Pesan sudah disusun dan dapat disalin dari pratinjau di bawah."
      : "";

  const waitlistUrl = pendingDate
    ? getWhatsAppUrl(
        `Halo, saya ingin masuk daftar tunggu ${SITE_CONFIG.name} untuk tanggal ${formatDisplayDate(
          pendingDate,
        )}.`,
      )
    : null;

  function clearSelectionNotices() {
    setCalendarError("");
    setPendingDate(null);
  }

  function handleCheckInChange(value: string) {
    clearSelectionNotices();
    setCheckIn(value);
    if (checkOut && checkOut <= value) {
      setCheckOut("");
    }
  }

  function handleCheckOutChange(value: string) {
    clearSelectionNotices();
    setCheckOut(value);
  }

  function handleDayClick(ymd: string) {
    if (ymd < today) return;
    clearSelectionNotices();

    const info = getNightInfo(ymd, events);
    const clickedDate = parseYmd(ymd);
    if (
      clickedDate.getUTCFullYear() !== visibleMonth.year ||
      clickedDate.getUTCMonth() !== visibleMonth.monthIndex
    ) {
      setVisibleMonth({
        year: clickedDate.getUTCFullYear(),
        monthIndex: clickedDate.getUTCMonth(),
      });
    }

    if (info.status === "pending") {
      setPendingDate(ymd);
      return;
    }

    if (info.status === "terisi") {
      // A check-out day is not a night, so it may coincide with another
      // guest's check-in day as long as the nights before it are free.
      if (
        checkIn &&
        !checkOut &&
        ymd > checkIn &&
        isRangeAvailable(checkIn, ymd, events)
      ) {
        setCheckOut(ymd);
      }
      return;
    }

    if (!checkIn || checkOut || ymd <= checkIn) {
      setCheckIn(ymd);
      setCheckOut("");
      return;
    }

    if (!isRangeAvailable(checkIn, ymd, events)) {
      setCalendarError(
        "Rentang menginap tidak boleh melewati malam Pending atau Terisi.",
      );
      return;
    }

    setCheckOut(ymd);
  }

  function shiftMonth(delta: number) {
    const next = new Date(
      Date.UTC(visibleMonth.year, visibleMonth.monthIndex + delta, 1),
    );
    setVisibleMonth({
      year: next.getUTCFullYear(),
      monthIndex: next.getUTCMonth(),
    });
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setAttempted(true);
    if (!canBook || !waUrl) return;
    window.open(waUrl, "_blank", "noopener,noreferrer");
  }

  return (
    <section
      id="booking"
      aria-labelledby="booking-title"
      className="scroll-mt-20 rounded-3xl border border-stone-200/90 bg-white p-6 shadow-xs sm:p-10"
    >
      <div className="flex flex-col gap-4 border-b border-stone-200 pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-2">
          <p className="text-xs font-semibold tracking-wider text-emerald-800 uppercase">
            Ketersediaan &amp; Pemesanan
          </p>
          <h2
            id="booking-title"
            className="text-2xl font-semibold tracking-tight text-stone-900 sm:text-3xl"
          >
            Booking &amp; Kalender
          </h2>
          <p className="max-w-2xl text-sm leading-relaxed text-stone-600 sm:text-base">
            Pilih tanggal menginap untuk melihat ketersediaan dan perkiraan
            total, lalu kirim pesan booking melalui WhatsApp.
          </p>
        </div>

        <span className="inline-flex w-fit items-center rounded-full bg-stone-100 px-3 py-1 text-xs font-semibold text-stone-700 ring-1 ring-stone-300/80">
          Status Kalender
        </span>
      </div>

      <div
        role="note"
        className="mt-6 rounded-2xl border border-stone-200 bg-[#FAF8F5] px-4 py-3.5 text-sm text-stone-700"
      >
        <span className="font-semibold text-stone-900">Catatan:</span> Status
        ketersediaan diambil dari kalender pemilik. Tarif dan kapasitas tamu
        masih data contoh sementara. Tanggal dianggap pasti setelah
        dikonfirmasi admin dan DP dibayar.
      </div>

      <div className="mt-6 grid gap-8 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <div className="rounded-2xl border border-stone-200 bg-[#FAF8F5] p-4 sm:p-5">
            <div className="flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => shiftMonth(-1)}
                disabled={visibleMonthKey <= currentMonthKey}
                aria-label="Bulan sebelumnya"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-stone-300 bg-white text-stone-800 transition-colors hover:bg-stone-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-800 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-4 w-4"
                >
                  <path d="m15 18-6-6 6-6" />
                </svg>
              </button>
              <p
                aria-live="polite"
                className="text-base font-semibold text-stone-900 sm:text-lg"
              >
                {MONTH_LABELS[visibleMonth.monthIndex]} {visibleMonth.year}
              </p>
              <button
                type="button"
                onClick={() => shiftMonth(1)}
                aria-label="Bulan berikutnya"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-stone-300 bg-white text-stone-800 transition-colors hover:bg-stone-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-800"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-4 w-4"
                >
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </button>
            </div>

            <div
              role="group"
              aria-label={`Kalender ketersediaan ${MONTH_LABELS[visibleMonth.monthIndex]} ${visibleMonth.year}`}
              className="mt-4 grid grid-cols-7 gap-1 sm:gap-1.5"
            >
              {WEEKDAY_LABELS.map((label) => (
                <div
                  key={label}
                  aria-hidden="true"
                  className="pb-1 text-center text-[11px] font-semibold tracking-wide text-stone-500 uppercase"
                >
                  {label}
                </div>
              ))}

              {calendarDays.map((ymd) => {
                const info = getNightInfo(ymd, events);
                const isPast = ymd < today;
                const isOutsideMonth = !ymd.startsWith(visibleMonthKey);
                const isSelectedCheckIn = ymd === checkIn;
                const isSelectedCheckOut = ymd === checkOut;
                const isInStay =
                  validStay && ymd > checkIn && ymd < checkOut;
                const canBeCheckout = Boolean(
                  checkIn &&
                    !checkOut &&
                    ymd > checkIn &&
                    info.status === "terisi" &&
                    isRangeAvailable(checkIn, ymd, events),
                );
                const isDisabled =
                  isPast || (info.status === "terisi" && !canBeCheckout);

                const statusLabel =
                  info.status === "promo"
                    ? info.discount > 0
                      ? `-${info.discount}%`
                      : "Promo"
                    : info.status === "pending"
                      ? "Tunggu"
                      : info.status === "terisi"
                        ? "Penuh"
                        : "✓";

                const statusDescription =
                  info.status === "promo"
                    ? `promo diskon ${info.discount}%, bisa dipilih`
                    : info.status === "pending"
                      ? "pending, tidak bisa dipilih, tersedia daftar tunggu via WhatsApp"
                      : info.status === "terisi"
                        ? canBeCheckout
                          ? "terisi, bisa dipilih sebagai tanggal check-out"
                          : "terisi, tidak bisa dipilih"
                        : "kosong, bisa dipilih";

                const statusClasse =
                  info.status === "promo"
                    ? "border-emerald-300 bg-emerald-100 text-emerald-950 hover:border-emerald-500 hover:bg-emerald-200"
                    : info.status === "pending"
                      ? "border-amber-300 bg-amber-50 text-amber-950 hover:bg-amber-100"
                      : info.status === "terisi"
                        ? canBeCheckout
                          ? "border-red-200 bg-red-50 text-red-900 hover:bg-red-100"
                          : "border-red-200 bg-red-50 text-red-900"
                        : "border-emerald-200 bg-emerald-50 text-emerald-950 hover:border-emerald-400 hover:bg-emerald-100";

                const selectionClass =
                  isSelectedCheckIn || isSelectedCheckOut
                    ? "ring-2 ring-emerald-700 ring-offset-1"
                    : isInStay
                      ? "ring-1 ring-emerald-500"
                      : "";

                const dayNumber = Number(ymd.slice(8, 10));

                return (
                  <button
                    key={ymd}
                    type="button"
                    onClick={() => handleDayClick(ymd)}
                    disabled={isDisabled}
                    aria-label={`${formatDisplayDate(ymd)}: ${statusDescription}${
                      isSelectedCheckIn
                        ? ", tanggal check-in terpilih"
                        : isSelectedCheckOut
                          ? ", tanggal check-out terpilih"
                          : isInStay
                            ? ", termasuk malam menginap"
                            : ""
                    }`}
                    aria-pressed={
                      isSelectedCheckIn ||
                      isSelectedCheckOut ||
                      isInStay ||
                      pendingDate === ymd
                    }
                    className={`flex min-h-12 flex-col items-center justify-center gap-0.5 rounded-xl border px-0.5 py-1 text-center transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-emerald-800 disabled:cursor-not-allowed ${
                      isPast
                        ? "border-stone-200 bg-stone-50 text-stone-300"
                        : statusClasse
                    } ${isOutsideMonth ? "opacity-45" : ""} ${selectionClass}`}
                  >
                    <span className="text-xs leading-none font-semibold sm:text-sm">
                      {dayNumber}
                    </span>
                    <span
                      aria-hidden="true"
                      className="text-[9px] leading-none font-semibold sm:text-[10px]"
                    >
                      {statusLabel}
                    </span>
                  </button>
                );
              })}
            </div>

            <ul
              aria-label="Keterangan status kalender"
              className="mt-4 flex flex-wrap gap-x-4 gap-y-2 border-t border-stone-200 pt-3.5 text-xs text-stone-600"
            >
              <li className="inline-flex items-center gap-1.5">
                <span
                  aria-hidden="true"
                  className="inline-flex h-4 w-6 items-center justify-center rounded border border-emerald-200 bg-emerald-50 text-[9px] font-semibold text-emerald-800"
                >
                  ✓
                </span>
                Kosong (bisa dipilih)
              </li>
              <li className="inline-flex items-center gap-1.5">
                <span
                  aria-hidden="true"
                  className="inline-flex h-4 w-6 items-center justify-center rounded border border-emerald-300 bg-emerald-100 text-[8px] font-semibold text-emerald-900"
                >
                  -%
                </span>
                Promo (bisa dipilih)
              </li>
              <li className="inline-flex items-center gap-1.5">
                <span
                  aria-hidden="true"
                  className="inline-flex h-4 w-6 items-center justify-center rounded border border-amber-300 bg-amber-50 text-[8px] font-semibold text-amber-900"
                >
                  !
                </span>
                Pending (tidak bisa dipilih)
              </li>
              <li className="inline-flex items-center gap-1.5">
                <span
                  aria-hidden="true"
                  className="inline-flex h-4 w-6 items-center justify-center rounded border border-red-200 bg-red-50 text-[8px] font-semibold text-red-900"
                >
                  ×
                </span>
                Terisi (tidak bisa dipilih)
              </li>
            </ul>
          </div>

          {pendingDate && (
            <div
              role="status"
              className="mt-4 rounded-2xl border border-amber-200 bg-amber-50/80 p-4 text-sm text-amber-950"
            >
              <p className="font-semibold">
                {formatDisplayDate(pendingDate)} sedang Pending
              </p>
              <p className="mt-1 leading-relaxed text-amber-950/85">
                Tanggal ini ditahan menunggu DP sehingga belum bisa dipilih.
                Hubungi pemilik untuk masuk daftar tunggu.
              </p>
              {waitlistUrl ? (
                <a
                  href={waitlistUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center justify-center rounded-full bg-amber-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-amber-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-900"
                >
                  Daftar Tunggu via WhatsApp
                </a>
              ) : (
                <p className="mt-2 text-xs leading-relaxed text-amber-900">
                  Nomor WhatsApp resmi belum dikonfigurasi; tombol daftar
                  tunggu akan aktif setelah nomor tersedia.
                </p>
              )}
            </div>
          )}

          {calendarError && (
            <p
              role="alert"
              className="mt-4 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-800"
            >
              {calendarError}
            </p>
          )}

          <div className="mt-4 rounded-2xl border border-emerald-200 bg-emerald-50/60 p-4">
            <p className="text-xs font-semibold tracking-wider text-emerald-900 uppercase">
              Ringkasan Menginap
            </p>
            {validStay && priceSummary ? (
              <dl className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
                <div className="flex items-baseline justify-between gap-2 sm:block">
                  <dt className="text-stone-600">Check-in</dt>
                  <dd className="font-semibold text-stone-900">
                    {formatDisplayDate(checkIn)}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-2 sm:block">
                  <dt className="text-stone-600">Check-out</dt>
                  <dd className="font-semibold text-stone-900">
                    {formatDisplayDate(checkOut)}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-2 sm:block">
                  <dt className="text-stone-600">Jumlah malam</dt>
                  <dd className="font-semibold text-stone-900">
                    {nights.length} malam
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-2 sm:block">
                  <dt className="text-stone-600">Total perkiraan</dt>
                  <dd className="text-lg font-bold text-emerald-900">
                    {formatRupiah(priceSummary.total)}
                  </dd>
                </div>
                {priceSummary.savings > 0 && (
                  <div className="sm:col-span-2">
                    <p className="text-xs text-emerald-900">
                      Hemat promo:{" "}
                      <span className="font-semibold">
                        {formatRupiah(priceSummary.savings)}
                      </span>{" "}
                      dari harga normal.
                    </p>
                  </div>
                )}
              </dl>
            ) : (
              <p className="mt-2 text-sm leading-relaxed text-stone-600">
                Pilih tanggal check-in lalu tanggal check-out pada kalender atau
                isi form di samping untuk melihat jumlah malam dan total
                perkiraan.
              </p>
            )}
          </div>
        </div>

        <form
          noValidate
          onSubmit={handleSubmit}
          aria-labelledby="booking-form-title"
          className="flex flex-col gap-4 lg:col-span-5"
        >
          <div>
            <h3
              id="booking-form-title"
              className="text-lg font-semibold text-stone-900"
            >
              Form Booking
            </h3>
            <p className="mt-1 text-sm leading-relaxed text-stone-600">
              Data tamu tidak disimpan di web; pesan disusun untuk dikirim ke
              WhatsApp pemilik.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
            <div>
              <label
                htmlFor="booking-checkin"
                className="block text-sm font-medium text-stone-800"
              >
                Tanggal check-in
              </label>
              <input
                id="booking-checkin"
                type="date"
                value={checkIn}
                min={today}
                onChange={(event) => handleCheckInChange(event.target.value)}
                aria-invalid={Boolean(checkInError || missingDatesError)}
                aria-describedby={
                  checkInError || missingDatesError
                    ? "booking-date-error"
                    : undefined
                }
                className="mt-1.5 w-full rounded-xl border border-stone-300 bg-white px-3 py-2.5 text-sm text-stone-900 focus:border-emerald-700 focus:outline-2 focus:outline-offset-1 focus:outline-emerald-700"
              />
            </div>

            <div>
              <label
                htmlFor="booking-checkout"
                className="block text-sm font-medium text-stone-800"
              >
                Tanggal check-out
              </label>
              <input
                id="booking-checkout"
                type="date"
                value={checkOut}
                min={
                  checkIn && checkIn >= today
                    ? addDays(checkIn, 1)
                    : addDays(today, 1)
                }
                onChange={(event) => handleCheckOutChange(event.target.value)}
                aria-invalid={Boolean(stayError || missingDatesError)}
                aria-describedby={
                  stayError || missingDatesError
                    ? "booking-date-error"
                    : undefined
                }
                className="mt-1.5 w-full rounded-xl border border-stone-300 bg-white px-3 py-2.5 text-sm text-stone-900 focus:border-emerald-700 focus:outline-2 focus:outline-offset-1 focus:outline-emerald-700"
              />
            </div>
          </div>

          {(missingDatesError || stayError) && (
            <p
              id="booking-date-error"
              role="alert"
              className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-800"
            >
              {missingDatesError || stayError}
            </p>
          )}

          <div>
            <label
              htmlFor="booking-guests"
              className="block text-sm font-medium text-stone-800"
            >
              Jumlah tamu
            </label>
            <input
              id="booking-guests"
              type="number"
              inputMode="numeric"
              min={1}
              max={EXAMPLE_MAX_GUESTS}
              value={guests}
              onChange={(event) =>
                setGuests(
                  event.target.value === "" ? 0 : Number(event.target.value),
                )
              }
              aria-invalid={Boolean(guestsError)}
              aria-describedby="booking-guests-hint"
              className="mt-1.5 w-full rounded-xl border border-stone-300 bg-white px-3 py-2.5 text-sm text-stone-900 focus:border-emerald-700 focus:outline-2 focus:outline-offset-1 focus:outline-emerald-700"
            />
            <p
              id="booking-guests-hint"
              className={`mt-1.5 text-xs leading-relaxed ${
                guestsError ? "text-red-700" : "text-stone-500"
              }`}
            >
              {guestsError ||
                `Contoh kapasitas maksimal: ${EXAMPLE_MAX_GUESTS} orang (menunggu konfirmasi pemilik).`}
            </p>
          </div>

          <div>
            <label
              htmlFor="booking-name"
              className="block text-sm font-medium text-stone-800"
            >
              Nama
            </label>
            <input
              id="booking-name"
              type="text"
              autoComplete="name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              aria-invalid={Boolean(nameError)}
              aria-describedby={nameError ? "booking-name-error" : undefined}
              className="mt-1.5 w-full rounded-xl border border-stone-300 bg-white px-3 py-2.5 text-sm text-stone-900 focus:border-emerald-700 focus:outline-2 focus:outline-offset-1 focus:outline-emerald-700"
            />
            {nameError && (
              <p
                id="booking-name-error"
                role="alert"
                className="mt-1.5 text-xs text-red-700"
              >
                {nameError}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="booking-phone"
              className="block text-sm font-medium text-stone-800"
            >
              Nomor WhatsApp
            </label>
            <input
              id="booking-phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              placeholder="08xxxxxxxxxx"
              value={phone}
              onChange={(event) => setPhone(event.target.value)}
              aria-invalid={Boolean(phoneError)}
              aria-describedby={phoneError ? "booking-phone-error" : undefined}
              className="mt-1.5 w-full rounded-xl border border-stone-300 bg-white px-3 py-2.5 text-sm text-stone-900 focus:border-emerald-700 focus:outline-2 focus:outline-offset-1 focus:outline-emerald-700"
            />
            {phoneError && (
              <p
                id="booking-phone-error"
                role="alert"
                className="mt-1.5 text-xs text-red-700"
              >
                {phoneError}
              </p>
            )}
          </div>

          <button
            type="submit"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#15803D] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#166534] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-950"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="h-5 w-5 shrink-0"
            >
              <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2Zm5.8 14.07c-.24.68-1.41 1.3-1.95 1.38-.5.08-1.13.11-1.82-.11-.42-.13-.96-.31-1.66-.61-2.92-1.26-4.82-4.21-4.96-4.4-.15-.2-1.18-1.57-1.18-2.99 0-1.43.75-2.13 1.01-2.42.27-.29.58-.36.77-.36.19 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.82 2.01.89 2.15.07.15.12.32.02.51-.1.2-.15.32-.29.49-.15.17-.31.38-.44.51-.15.15-.3.31-.13.61.17.29.76 1.26 1.64 2.04 1.13 1.01 2.08 1.32 2.38 1.47.29.15.46.12.63-.07.17-.19.73-.85.92-1.14.19-.29.39-.24.65-.15.27.1 1.69.8 1.98.94.29.15.48.22.55.34.07.12.07.7-.17 1.38Z" />
            </svg>
            Booking via WhatsApp
          </button>

          {bookingConfigError && (
            <p
              role="alert"
              className="rounded-xl border border-amber-200 bg-amber-50 px-3.5 py-2.5 text-xs leading-relaxed text-amber-900"
            >
              {bookingConfigError}
            </p>
          )}

          <p className="text-xs leading-relaxed text-stone-500">
            Tanggal dianggap pasti setelah dikonfirmasi admin dan DP dibayar.
            Data tamu tidak disimpan di web.
          </p>

          {waMessage && (
            <div>
              <label
                htmlFor="booking-wa-preview"
                className="block text-xs font-semibold tracking-wide text-stone-600 uppercase"
              >
                Pratinjau pesan WhatsApp
              </label>
              <textarea
                id="booking-wa-preview"
                readOnly
                rows={6}
                value={waMessage}
                className="mt-1.5 w-full resize-none rounded-xl border border-stone-200 bg-[#FAF8F5] px-3 py-2.5 text-xs leading-relaxed text-stone-700"
              />
            </div>
          )}
        </form>
      </div>
    </section>
  );
}
