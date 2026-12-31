# Pembagian file

## Frontend

- `app/page.tsx` — halaman dan interaksi booking.
- `app/globals.css` — tampilan halaman.
- `lib/mock.ts` — data contoh untuk pengembangan tampilan.
- `lib/types.ts` — kontrak bersama untuk data booking.

## Backend

- `app/api/booking/route.ts` — endpoint `GET /api/booking` dan integrasi Google Calendar.
- `lib/price.ts` — tanda tangan fungsi perhitungan harga.
- `lib/types.ts` — kontrak respons endpoint yang dipakai bersama.

Rentang `start` sampai `end` inklusif: keduanya menunjukkan malam yang tercakup. Check-out tidak termasuk malam yang dihitung.
