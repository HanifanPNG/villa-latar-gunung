"use client";

import { useState } from "react";
import { CHECK_IN_OUT_POLICY, FAQ_ITEMS } from "./info-data";

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  return (
    <section
      id="faq"
      aria-labelledby="faq-title"
      className="scroll-mt-20 rounded-3xl border border-stone-200/90 bg-white p-6 shadow-xs sm:p-10"
    >
      <div className="flex flex-col gap-4 border-b border-stone-200 pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-2">
          <p className="text-xs font-semibold tracking-wider text-emerald-800 uppercase">
            Informasi Penting
          </p>
          <h2
            id="faq-title"
            className="text-2xl font-semibold tracking-tight text-stone-900 sm:text-3xl"
          >
            Aturan Menginap &amp; FAQ
          </h2>
          <p className="max-w-2xl text-sm leading-relaxed text-stone-600 sm:text-base">
            Ringkasan aturan menginap dan pertanyaan yang sering diajukan.
            Detail kebijakan masih menunggu konfirmasi pemilik villa.
          </p>
        </div>

        <span className="inline-flex w-fit items-center rounded-full bg-stone-100 px-3 py-1 text-xs font-semibold text-stone-700 ring-1 ring-stone-300/80">
          Draf · Perlu Konfirmasi
        </span>
      </div>

      <dl className="mt-6 grid gap-3 sm:grid-cols-2">
        <div className="rounded-2xl border border-stone-200 bg-[#FAF8F5] p-4">
          <dt className="text-xs font-semibold tracking-wider text-stone-500 uppercase">
            Waktu Check-in
          </dt>
          <dd className="mt-1 text-sm font-semibold text-stone-900">
            {CHECK_IN_OUT_POLICY.checkIn}
          </dd>
        </div>
        <div className="rounded-2xl border border-stone-200 bg-[#FAF8F5] p-4">
          <dt className="text-xs font-semibold tracking-wider text-stone-500 uppercase">
            Waktu Check-out
          </dt>
          <dd className="mt-1 text-sm font-semibold text-stone-900">
            {CHECK_IN_OUT_POLICY.checkOut}
          </dd>
        </div>
      </dl>

      <div className="mt-6 space-y-3">
        {FAQ_ITEMS.map((item) => {
          const isOpen = openId === item.id;
          const panelId = `faq-panel-${item.id}`;
          const buttonId = `faq-button-${item.id}`;

          return (
            <div
              key={item.id}
              className="overflow-hidden rounded-2xl border border-stone-200 bg-[#FAF8F5]"
            >
              <h3>
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() =>
                    setOpenId((prev) => (prev === item.id ? null : item.id))
                  }
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-stone-900 transition-colors hover:bg-stone-100/70 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-emerald-800 sm:text-base"
                >
                  <span>{item.question}</span>
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className={`h-5 w-5 shrink-0 text-stone-500 transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  >
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </button>
              </h3>

              {isOpen && (
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className="border-t border-stone-200/80 bg-white px-5 py-4 text-sm leading-relaxed text-stone-600"
                >
                  <p>{item.answer}</p>
                  {item.statusLabel && (
                    <span className="mt-2.5 inline-flex items-center rounded-full bg-stone-100 px-2.5 py-0.5 text-xs font-medium text-stone-700">
                      {item.statusLabel}
                    </span>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
