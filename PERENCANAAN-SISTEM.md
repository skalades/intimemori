# 📋 PERENCANAAN SISTEM MANAGEMENT KEBUTUHAN
## intimemori creative universe

> Photography · Videography · Wedding · Yearbook · Graduation · Corporate & Event Documentation

---

## 🎯 Tujuan Sistem

Membangun sistem manajemen terpadu untuk bisnis photography & videography **intimemori** yang mencakup pengelolaan klien, booking, keuangan, tim, peralatan, dan deliverable hasil kerja — dirancang **modular, scalable, konsisten, dan mudah di-maintain**.

---

## 🏗️ PRINSIP ARSITEKTUR SISTEM

| Prinsip | Implementasi |
|---|---|
| **Modular** | Setiap fitur berdiri sendiri sebagai modul terpisah, bisa diaktifkan/nonaktifkan |
| **Scalable** | Struktur database & kode siap untuk pertumbuhan data & fitur baru |
| **Consistent** | Satu design system, satu coding standard, satu pola response API |
| **Maintainable** | Kode terstruktur (MVC + Service Layer), terdokumentasi, mudah di-debug |
| **Modular UI** | Komponen UI reusable, tidak ada duplikasi style, semua dari design token |

---

## 🧩 MODUL & FITUR

### Modul 1 — Manajemen Klien (Client Management)
- [ ] Data klien (nama, nomor HP, email, media sosial)
- [ ] Riwayat order per klien
- [ ] Status klien: Prospek / Aktif / Selesai
- [ ] Catatan/notes per klien

### Modul 2 — Manajemen Booking / Jadwal
- [ ] Form booking (tanggal, jenis layanan, lokasi, paket)
- [ ] Kalender jadwal pemotretan/videografi
- [ ] Status booking: Pending → Konfirmasi → On Progress → Selesai → Batal
- [ ] Notifikasi pengingat jadwal (via WhatsApp / email)
- [ ] Multi-event dalam satu hari

### Modul 3 — Manajemen Layanan & Paket
- [ ] Daftar layanan: Wedding, Yearbook, Graduation, Corporate, Event
- [ ] Manajemen paket (nama, harga, deskripsi, durasi)
- [ ] Add-on / layanan tambahan
- [ ] Harga custom per klien

### Modul 4 — Manajemen Keuangan
- [ ] Invoice otomatis per booking
- [ ] Tracking pembayaran: DP & Pelunasan
- [ ] Laporan pemasukan (harian / bulanan / tahunan)
- [ ] Catatan pengeluaran operasional
- [ ] Export laporan ke PDF / Excel

### Modul 5 — Manajemen Deliverable / Hasil Kerja
- [ ] Tracking status editing: Proses → Review → Revisi → Selesai
- [ ] Upload & kirim file ke klien (link Google Drive / cloud)
- [ ] Deadline pengiriman per booking
- [ ] Riwayat revisi

### Modul 6 — Manajemen Tim / Crew
- [x] Data crew (nama, peran: fotografer / videografer / editor / asisten)
- [x] Penugasan crew per event/booking
- [x] Jadwal & availability crew
- [x] Catatan honor/fee crew per project

### Modul 7 — Dashboard & Laporan
- [ ] Ringkasan booking aktif hari ini / minggu ini
- [ ] Statistik pendapatan (grafik)
- [ ] Jadwal event mendatang
- [ ] Booking yang mendekati deadline
- [ ] Status peralatan yang sedang keluar / dipinjam
- [ ] Ringkasan status pembayaran

### Modul 8 — Manajemen Portofolio / Konten
- [ ] Upload karya terbaru
- [ ] Kategorisasi per jenis event
- [ ] Tampilkan ke landing page/website

---

### Modul 9 — Manajemen Peralatan (Equipment Management) 🆕
> Mengelola seluruh inventaris peralatan photography & videography

#### 9.1 — Inventaris Peralatan
- [ ] Data peralatan (nama, kode alat, kategori, merk, serial number)
- [ ] Kategori: Kamera / Lensa / Lighting / Audio / Stabilizer / Aksesoris / Lainnya
- [ ] Kondisi alat: Baik / Perlu Servis / Rusak / Tidak Aktif
- [ ] Lokasi penyimpanan alat
- [ ] Harga beli & tanggal beli (untuk aset tracking)
- [ ] Foto dokumentasi alat

#### 9.2 — Peminjaman & Pengembalian Alat
- [ ] Form peminjaman alat per event/booking
- [ ] Status alat: Tersedia / Dipinjam / Servis / Rusak
- [ ] Tracking alat yang sedang keluar (siapa, kapan, untuk event apa)
- [ ] Checklist kondisi alat saat keluar & kembali
- [ ] Riwayat penggunaan per alat

#### 9.3 — Jadwal & Konflik Alat
- [ ] Cek ketersediaan alat per tanggal
- [ ] Deteksi konflik alat (satu alat dijadwalkan untuk 2 event di hari sama)
- [ ] Antrian peminjaman alat

#### 9.4 — Perawatan & Servis
- [ ] Jadwal perawatan rutin per alat
- [ ] Catatan riwayat servis (tanggal, masalah, biaya)
- [ ] Alert alat yang perlu servis

---

### Modul 10 — Surat & Dokumen Resmi 🆕
> Generate dan arsipkan dokumen resmi operasional intimemori

#### 10.1 — Surat Tugas
- [ ] Generate Surat Tugas otomatis per booking/event
- [ ] Isi otomatis: nama crew, tanggal, lokasi, jenis event, nama klien
- [ ] Nomor surat otomatis (format: ST/intimemori/BULAN/TAHUN/URUTAN)
- [ ] Download PDF dengan kop surat intimemori
- [ ] Tanda tangan digital / stempel

#### 10.2 — Surat Penugasan Crew
- [ ] Surat penugasan resmi untuk crew yang ditugaskan
- [ ] Detail peran & tanggung jawab crew di event tersebut
- [ ] Informasi honor/fee yang disepakati
- [ ] Persetujuan / acknowledgment crew (tanda tangan)

#### 10.3 — Berita Acara Keluar Alat
- [ ] Generate Berita Acara Keluar Alat per event
- [ ] Daftar alat yang dibawa (otomatis dari data peminjaman)
- [ ] Kondisi alat saat keluar (checklist)
- [ ] Ditandatangani penanggung jawab alat & crew penerima
- [ ] Nomor surat otomatis (format: BAKA/intimemori/BULAN/TAHUN/URUTAN)

#### 10.4 — Berita Acara Kembali Alat
- [ ] Generate otomatis saat alat dikembalikan
- [ ] Kondisi alat saat kembali vs saat keluar
- [ ] Catatan kerusakan / kehilangan (jika ada)
- [ ] Tanda tangan penerima alat kembali

#### 10.5 — Arsip Dokumen
- [ ] Semua surat tersimpan & bisa dicari kembali
- [ ] Filter arsip: per event, per crew, per periode, per jenis surat
- [ ] Download ulang kapan saja

---

## 🛠️ TEKNOLOGI STACK

| Layer | Teknologi |
|---|---|
| Backend | Laravel 12 (PHP) |
| Frontend | Inertia.js + React (SPA) |
| Database | MySQL |
| Auth | Laravel Breeze + Roles (Spatie Permission) |
| Storage | Local Storage + Cloud (Google Drive API) |
| PDF Generator | DomPDF / Browsershot |
| Notifikasi | Fonnte (WhatsApp API) |
| Export | Laravel Excel |
| Queue | Laravel Queue + Redis (untuk notifikasi async) |

---

## 🗄️ DATABASE SCHEMA

### Modul Klien & Booking
```
clients          → id, name, phone, email, social_media, notes, status, timestamps
services         → id, name, category, description, base_price, duration, is_active
packages         → id, service_id, name, price, details, is_active
bookings         → id, client_id, package_id, event_date, location, status, notes
booking_addons   → id, booking_id, addon_name, price
invoices         → id, booking_id, total_amount, dp_amount, dp_paid_at, status
payments         → id, invoice_id, amount, method, paid_at, note
deliverables     → id, booking_id, status, drive_link, deadline, notes
```

### Modul Tim & Crew
```
crew             → id, name, role, phone, bank_account, is_active
crew_assignments → id, booking_id, crew_id, fee, note, confirmed_at
```

### Modul Peralatan 🆕
```
equipment        → id, code, name, category, brand, serial_number, condition,
                   storage_location, purchase_price, purchase_date, photo, notes
equipment_loans  → id, equipment_id, booking_id, crew_id, loaned_at, returned_at,
                   condition_out, condition_in, notes_out, notes_in
equipment_services → id, equipment_id, issue, service_date, cost, vendor, notes, resolved_at
```

### Modul Dokumen & Surat 🆕
```
documents        → id, type, number, booking_id, crew_id, issued_at, pdf_path,
                   signed_by, status, metadata (JSON)
document_items   → id, document_id, equipment_id, quantity, condition, note
```

### Sistem
```
expenses         → id, category, amount, date, note
users            → id, name, email, role, crew_id (nullable)
audit_logs       → id, user_id, action, model, model_id, old_values, new_values
```

---

## 🎨 UI / DESIGN SYSTEM — intimemori

> UI harus **mencerminkan identitas visual intimemori**: elegan, premium, profesional, artistic

### Color Palette
```
Primary     : #0D2B35  → Dark Teal (warna logo intimemori)
Secondary   : #1A4A5A  → Deep Ocean
Accent      : #3ECFCF  → Bright Teal / Cyan
Surface     : #0A1F28  → Near Black (dark mode background)
Card BG     : rgba(255,255,255,0.05) → Glassmorphism
Text Main   : #F0F4F5  → Off White
Text Muted  : #8FAAB3  → Soft Blue Grey
Success     : #2ECC71
Warning     : #F39C12
Danger      : #E74C3C
Border      : rgba(62, 207, 207, 0.15) → Subtle Teal Border
```

### Tipografi
```
Font Utama  : "Outfit" (Google Fonts) → clean, modern, professional
Font Aksen  : "Playfair Display" → untuk heading premium / tagline
Font Mono   : "JetBrains Mono" → untuk kode / nomor dokumen
```

### Visual Style
- 🌑 **Dark mode** sebagai default (sesuai nuansa brand intimemori)
- 🪟 **Glassmorphism** pada card & sidebar
- ✨ **Subtle glow effect** warna teal pada elemen aktif
- 🎞️ **Grain/texture overlay** halus (seperti nuansa film photography)
- 📐 **Grid-based layout** yang rapi dan konsisten
- 🔄 **Micro-animations** pada transisi halaman & interaksi elemen

### Komponen UI Reusable
- `<AppCard>` — card glassmorphism standar
- `<StatusBadge>` — badge status dengan warna konsisten
- `<DataTable>` — tabel data dengan filter, sort, search
- `<PageHeader>` — header halaman + breadcrumb
- `<SidebarNav>` — navigasi modular berdasarkan role
- `<DocumentPreview>` — preview PDF surat sebelum download
- `<EquipmentStatusChip>` — chip kondisi alat

---

## 🚀 FASE PENGEMBANGAN

### ✅ Fase 1 — Fondasi & MVP
> Target: Sistem operasional dasar siap pakai

- [x] Setup Laravel 12 + Inertia.js + React
- [x] Auth & Role Management (Spatie)
- [x] Design System & Layout Dasar (dark UI intimemori)
- [x] Modul 1: Klien (CRUD)
- [x] Modul 3: Layanan & Paket (CRUD)
- [x] Modul 2: Booking (CRUD + status flow)
- [x] Modul 7: Dashboard ringkasan

### 🔲 Fase 2 — Keuangan, Tim & Peralatan
- [ ] Modul 4: Invoice & Pembayaran
- [ ] Modul 6: Crew & Penugasan
- [ ] Modul 9: Inventaris Peralatan (CRUD)
- [ ] Modul 9: Peminjaman & Pengembalian Alat
- [ ] Laporan keuangan dasar

### 🔲 Fase 3 — Dokumen & Surat Resmi
- [ ] Modul 10: Surat Tugas (generate + PDF)
- [ ] Modul 10: Surat Penugasan Crew
- [ ] Modul 10: Berita Acara Keluar/Kembali Alat
- [ ] Modul 10: Arsip Dokumen
- [ ] Integrasi kop surat intimemori + tanda tangan

### 🔲 Fase 4 — Deliverable & Notifikasi
- [ ] Modul 5: Tracking Editing
- [ ] Pengiriman link file ke klien
- [ ] Notifikasi WhatsApp (booking, invoice, deadline, alat)
- [ ] Modul 9: Perawatan & Servis Alat

### 🔲 Fase 5 — Portofolio & Publik
- [ ] Modul 8: Portofolio
- [ ] Landing page publik intimemori
- [ ] Form booking online untuk klien

### 🔲 Fase 6 — Laporan Lanjutan & Optimasi
- [ ] Export PDF & Excel lengkap
- [ ] Grafik statistik lanjutan (per layanan, per alat, per crew)
- [ ] Audit log & activity feed
- [ ] Performance optimization
- [ ] Mobile responsive polish

---

## 👤 USER ROLES & AKSES

| Role | Modul yang Bisa Diakses |
|---|---|
| **Super Admin** | Semua modul + pengaturan sistem |
| **Admin Operasional** | Booking, Klien, Crew, Peralatan, Surat |
| **Keuangan** | Invoice, Pembayaran, Laporan Keuangan |
| **Crew / Fotografer** | Jadwal sendiri, Alat yang dipinjam, Surat Tugas milik sendiri |
| **Gudang / Logistik** | Inventaris Alat, Peminjaman, Berita Acara |

---

## 📌 CATATAN PRIORITAS

1. **Fase 1** dikerjakan lebih dulu — sistem harus bisa dipakai untuk booking harian
2. **Modul Peralatan & Surat** masuk Fase 2-3 — krusial untuk operasional lapangan
3. **Nomor surat otomatis** harus terstandarisasi sejak awal
4. **Design System** dibangun di Fase 1 agar semua modul berikutnya konsisten
5. Integrasi WhatsApp & portofolio publik adalah fitur lanjutan
6. **Audit log** wajib ada untuk semua aksi penting (siapa ubah apa, kapan)

---

*Dibuat: 2026-05-10 | Diperbarui: 2026-05-10 | Status: Draft v2*
