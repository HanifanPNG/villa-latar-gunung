# PRD Website Booking Villa Latar Gunung

Draf 1 · 31 Desember 2026 · Belum dikonfirmasi pemilik

## Ringkasan

Landing page satu halaman untuk Villa Latar Gunung, Baturraden, yang disewakan satu rumah penuh. Tamu bisa melihat foto, fasilitas, harga, diskon, dan tanggal kosong, lalu memesan lewat WhatsApp. Pemilik mengatur status dan promo dari Google Calendar.

**Tujuan**

- Tamu mendapat informasi yang jelas di satu tempat.
- Pemesanan langsung ke pemilik lebih mudah.
- Pertanyaan berulang soal harga dan tanggal kosong berkurang.

**Pengguna**

- **Calon tamu:** keluarga atau rombongan, kebanyakan membuka dari HP.
- **Pemilik atau admin:** mencatat booking dan promo, lalu membalas WA.

## Lingkup

| Masuk versi 1 | Belum masuk versi 1 |
| --- | --- |
| Landing page satu halaman | Pembayaran online |
| Kalender ketersediaan | Akun tamu dan halaman admin |
| Harga dan diskon otomatis | CMS untuk foto dan teks |
| Form booking ke WhatsApp | Sinkron otomatis dengan tiket.com atau Booking.com |
| Galeri, ulasan, lokasi, aturan, FAQ | Blog dan banyak bahasa |

Foto, teks, dan ulasan diganti manual oleh pembuat web.

## Susunan halaman

Menu atas menggulir ke bagian: Galeri, Fasilitas, Harga, Booking, Lokasi, FAQ. Tombol WhatsApp selalu terlihat.

### 1. Hero

- Foto terbaik villa, idealnya kolam dengan pemandangan gunung.
- Nama villa, lokasi, dan satu kalimat daya tarik.
- Harga per malam. Jika ada promo, tampilkan harga coret, harga baru, persen diskon, dan tanggal promo terdekat.
- Tombol **Cek Ketersediaan** yang menggulir ke form booking.

### 2. Galeri

- Kelompok foto: kamar, kamar mandi, kolam, dapur, ruang bersama, area BBQ, dan pemandangan.
- Tampil 6 sampai 8 foto, lalu tombol **Lihat semua** yang membuka popup.
- Popup bisa digeser di HP dan punya tombol tutup.

### 3. Fasilitas

Daftar ikon dan nama. Data awal dari listing online: kolam renang, kolam anak, karaoke, dapur, area BBQ, WiFi, Smart TV, parkir, keamanan 24 jam, dan sarapan. Hanya tampilkan yang sudah dibenarkan pemilik.

### 4. Kamar dan harga

- Sewa berlaku untuk satu rumah. Daftar kamar hanya informasi, bukan pilihan sewa.
- Listing Booking.com mencatat 6 kamar tidur dan 6 kamar mandi (perlu dikonfirmasi).
- Tiap kamar: foto, jenis kasur, dan fasilitas.
- Kapasitas maksimal dan biaya tamu tambahan ditulis jelas.
- Harga hari biasa dan akhir pekan (angka dari pemilik).

### 5. Booking dan kalender

Kalender menandai tiap malam:

| Status | Tampilan | Bisa dipilih |
| --- | --- | --- |
| Kosong | Hijau | Ya |
| Promo | Hijau dengan label persen | Ya |
| Pending | Kuning | Tidak, tersedia tombol daftar tunggu via WA |
| Terisi | Merah | Tidak |

Warna selalu disertai teks atau ikon agar tetap terbaca.

Isian form: tanggal check-in, tanggal check-out, jumlah tamu, nama, dan nomor WA.

Aturan form:

- Check-out harus setelah check-in.
- Tanggal lampau tidak bisa dipilih.
- Rentang menginap tidak boleh melewati malam Pending atau Terisi.
- Tanggal check-out boleh jatuh pada hari check-in tamu lain.
- Jumlah tamu tidak boleh melebihi kapasitas.
- Ringkasan menampilkan jumlah malam dan total perkiraan.

Tombol **Booking via WhatsApp** membuka pesan seperti ini:

> Halo, saya \[nama\] ingin booking Villa Latar Gunung.\
Check-in: \[tanggal\]\
Check-out: \[tanggal\]\
Tamu: \[jumlah\] orang\
Perkiraan total: \[rupiah\]\
Nomor WA: \[nomor\]

Catatan di bawah tombol: tanggal dianggap pasti setelah dikonfirmasi admin dan DP dibayar. Data tamu tidak disimpan di web.

### 6. Ulasan

- 3 sampai 6 ulasan asli: nama atau inisial, bulan menginap, dan isi.
- Dipasang dengan izin. Tidak ada ulasan karangan.
- Jika belum ada ulasan yang boleh dipakai, bagian ini disembunyikan.

### 7. Lokasi

- Alamat: Jl. Raya Desa Kemutug Lor, Dusun II, Kec. Baturraden, Banyumas (perlu dikonfirmasi).
- Peta Google Maps dan tombol **Buka petunjuk arah**.
- Jarak ke wisata terdekat, seperti Lokawisata Baturraden dan Kebun Raya Baturraden.

### 8. Aturan dan FAQ

- Jam check-in 14.00 dan check-out 12.00 (perlu dikonfirmasi).
- Besar DP, batas waktu bayar, pelunasan, pembatalan, dan ganti jadwal.
- Deposit kerusakan, batas tamu, hewan peliharaan, rokok, jam karaoke, dan bawaan makanan.
- FAQ tampil sebagai daftar yang bisa dibuka dan ditutup.

### 9. Footer dan kontak

Nama villa, alamat, nomor WA resmi, Instagram, tautan ke bagian halaman, dan tahun hak cipta.

## Aturan Google Calendar

Pemilik memakai kalender khusus villa. Semua acara dibuat **sepanjang hari**, dari tanggal malam pertama sampai malam terakhir.

| Judul acara | Arti |
| --- | --- |
| Terisi | Sudah dipesan |
| Pending | Ditahan, menunggu DP |
| Promo 20 | Diskon 20% |

- Contoh: check-in tanggal 5 dan check-out tanggal 7 ditulis sebagai acara tanggal 5 sampai 6.
- Jika bertumpuk, urutannya Terisi, lalu Pending, lalu Promo.
- Jika ada dua promo di satu malam, pakai diskon terbesar.
- Judul yang tidak dikenali dianggap Terisi agar aman.
- Acara yang memakai jam menandai seluruh tanggalnya sebagai Terisi.
- Jangan menulis nama atau nomor tamu di acara.
- Booking dari platform lain dicatat di kalender yang sama.

## Aturan harga

- Harga dihitung per malam, lalu dijumlahkan. Malam check-out tidak dihitung.
- Harga diskon = harga normal hari itu × (100 − diskon) / 100.
- Harga normal disimpan di kode. Pemilik hanya mengatur promo.
- Hero mencari promo pada malam kosong dalam 30 hari ke depan.
- Semua hitungan tanggal memakai zona waktu Asia/Jakarta.

## Teknis

- **Framework:** Next.js (App Router) dan Tailwind CSS.
- **Data:** Google Calendar API dengan service account, dibaca hanya di server.
- **Endpoint:** `GET /api/booking` mengembalikan tanggal mulai, tanggal selesai, status, dan diskon.
- **Cache:** sekitar 5 menit.
- **Hosting:** Netlify, Cloudflare, atau Vercel Pro. Paket Vercel Hobby tidak untuk pemakaian komersial.
- **Rahasia:** key dan ID kalender disimpan di environment variable.

Jika kalender gagal dibaca, web tidak boleh menampilkan semua tanggal sebagai kosong. Sembunyikan status, tampilkan **Cek ketersediaan via WA**, dan pakai harga normal.

## Kebutuhan mutu

- Dirancang untuk HP lebih dulu, tanpa geser ke samping pada lebar 360 px.
- Foto dikompres dan dimuat saat diperlukan.
- Teks terbaca jelas, gambar punya teks alternatif, dan form bisa dipakai dengan keyboard.
- Judul, deskripsi halaman, dan gambar pratinjau diisi untuk Google dan saat tautan dibagikan.

## Kriteria selesai

- [ ] Acara Terisi dan Pending tampil benar di web setelah cache diperbarui.
- [ ] Acara Promo mengubah harga di hero, kalender, dan total booking.
- [ ] Menginap campuran hari promo dan normal dihitung benar.
- [ ] Check-out di hari check-in tamu lain bisa dipilih.
- [ ] Pesan WhatsApp terisi sesuai form.
- [ ] Kegagalan kalender menampilkan pesan cadangan.
- [ ] Semua bagian rapi di HP dan laptop.
- [ ] Pemilik bisa menambah dan menghapus promo sendiri.

## Yang diminta dari pemilik

- [ ] Foto asli per bagian dan logo jika ada.
- [ ] Harga hari biasa, akhir pekan, dan musim liburan.
- [ ] Kapasitas, jumlah kamar, dan biaya tambahan.
- [ ] Daftar fasilitas yang benar.
- [ ] Aturan DP, pembatalan, dan menginap.
- [ ] Nomor WA resmi, Instagram, dan titik Google Maps.
- [ ] Ulasan yang boleh ditampilkan.
- [ ] Akses untuk menyiapkan kalender villa.

## Tahapan kerja

1. Konfirmasi PRD dan data dengan pemilik.
2. Setujui konsep desain.
3. Buat tampilan dengan data contoh.
4. Hubungkan Google Calendar.
5. Uji di HP, lalu latih pemilik.
6. Rilis dan rawat.
