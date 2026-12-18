# Product Requirements Document (PRD) — Papan Kanban Tugas Mandiri
## 1. Tujuan Produk
Membangun aplikasi manajemen tugas praktikum berbasis React untuk mencatat tugas
berprioritas, memfilter status pengerjaan, mencari tugas berdasarkan judul, dan menyimpan
data secara otomatis di browser.
## 2. Pembagian Modul Fitur (Iteratif)
### Iterasi 1: `src/components/TaskForm.jsx` (Fondasi Awal)
- Input teks judul tugas (`title`), wajib diisi, maksimal 60 karakter.
- Dropdown prioritas (`priority`): `"Rendah"`, `"Sedang"`, atau `"Tinggi"`.
- Tombol submit nonaktif (`disabled`) jika judul kosong atau lebih dari 60 karakter.
- Saat dikirim, memanggil prop `onAddTask(newTask)` lalu mengosongkan input.
### Iterasi 2: `src/components/TaskList.jsx` (Fitur Lanjutan via Pull Request)
- Menerima props: `tasks`, `onToggleTask`, dan `onDeleteTask`.
- Menyediakan 3 tombol filter lokal: `"Semua"`, `"Aktif"`, dan `"Selesai"`.
- Menampilkan badge warna prioritas (`Tinggi` merah, `Sedang` kuning, `Rendah` hijau).
- Menampilkan pesan informatif jika daftar tugas pada filter tersebut kosong.
### Iterasi 3: `src/components/SearchBar.jsx` (Pencarian Tugas — Tugas Evaluasi 1)
- Komponen presentasional dengan props `value` (string) dan `onChange(newValue)`.
- Menampilkan kotak input dengan placeholder `"Cari tugas berdasarkan judul..."`.
- Menampilkan tombol `"Bersihkan"` hanya ketika `value` tidak kosong.
- `src/components/TaskList.jsx` menyimpan state lokal `query` dan menampilkan `SearchBar`
  di atas daftar tugas.
- Pencarian mencocokkan `task.title` secara case-insensitive (huruf besar/kecil diabaikan)
  dengan operasi "mengandung" (`includes`), setelah spasi di awal/akhir kata kunci dipangkas.
- Pencarian dikombinasikan dengan filter status: tugas tampil jika lolos kedua syarat.
- Jika tidak ada hasil, tampilkan pesan `"Tidak ada tugas pada kategori ini."`.
- Pencarian TIDAK boleh mengubah array `tasks` di `App.jsx` (hanya data turunan untuk tampilan).
## 3. Kontrak Struktur Data (WAJIB DIPATUHI AI & PENGEMBANG)
State array `tasks` di `src/App.jsx` menyimpan objek dengan kunci persis berikut:
```json
{
  "id": 1734230000000,
  "title": "Menyusun dokumen PRD proyek",
  "priority": "Tinggi",
  "completed": false
}
```
## 4. Kriteria Penerimaan (Acceptance Criteria)
1. Pembaruan state array wajib immutable (`[...tasks, newTask]`, `.map()`, `.filter()`).
2. Data `tasks` tersimpan otomatis di `localStorage` dengan kunci `"kanban-mandiri-tasks"`.
3. Proyek lolos `npm run build` tanpa error maupun warning.
4. Mengetik "web" menampilkan hanya tugas yang judulnya mengandung "web" (mis. "Tugas Web").
5. Menghapus kata kunci (tombol Bersihkan) mengembalikan seluruh daftar sesuai filter status.
