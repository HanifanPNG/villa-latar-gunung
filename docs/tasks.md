# Rencana tugas

Folderisasi yang dipakai: `app/` untuk halaman dan route handler; `features/booking/` untuk UI booking; `lib/booking/` untuk aturan harga, kalender, dan tipe domain; `lib/google-calendar/` untuk adapter Google Calendar. Rahasia dan konfigurasi Google Calendar hanya dipakai di server.

## Backend

- [ ] **B1 `feat/be-price`**: harga per malam, diskon, zona waktu Asia/Jakarta, unit test.
- [ ] **B2 `feat/be-calendar`**: baca Google Calendar dan terapkan aturannya (setelah B1).
- [ ] **B3 `feat/be-api`**: `GET /api/booking`, cache 5 menit, dan respons cadangan (setelah B2).

## Frontend

- [ ] **F1 `feat/fe-layout`**: header, menu, footer, tombol WhatsApp.
- [ ] **F2 `feat/fe-hero`**: hero, harga, promo (setelah F1 dan B1).
- [ ] **F3 `feat/fe-gallery`**: grid foto dan popup (setelah F1).
- [ ] **F4 `feat/fe-info`**: fasilitas, kamar, ulasan, lokasi, FAQ (setelah F1).
- [ ] **F5 `feat/fe-booking`**: kalender, form, pesan WhatsApp (setelah F1 dan B1).
- [ ] **F6 `feat/fe-integration`**: sambungkan frontend ke API (setelah B3 dan F5).
