# Changelog

Semua perubahan penting proyek ini dicatat di file ini.

## v2.3.0

Rilis penyempurnaan: tautan berbagi terenkripsi, mode baca, dan perbaikan kasus tepi di alur task.

### Fitur baru

- **Tautan berbagi terenkripsi.** Passphrase opsional menyegel tautan dengan AES-GCM dan PBKDF2; penerima membukanya di browser.
- **Mode baca.** Tombol mengubah transkrip menjadi paragraf bersih tanpa timestamp, berguna untuk membaca dan screen reader.

### Peningkatan

- **Tautan bersama langsung terbuka.** Tautan dengan payload share kini mendarat di tampilan bersama, bukan halaman beranda.
- **Hasil berbagi per file.** Setiap hasil menyimpan tautannya sendiri, dan tautan tetap terlihat setelah disalin.
- **Kepadatan ringkas.** Pengaturan kini menskalakan token jarak, bukan menimpa class padding, sehingga layout tetap utuh.
- **Default template.** Template hanya mengubah bahasa tujuan terjemahan bila template memang menerjemahkan.

### Perbaikan bug

- **Target terjemahan tersembunyi tidak lagi memaksa English.** Dengan task Transcribe, memilih target terjemahan sebelumnya bisa diam-diam mengubah keluaran Whisper ke English. Diverifikasi dengan rekaman Indonesian yang kini tetap Indonesian.
- **State tautan tidak bocor.** Tautan berbagi tidak lagi muncul di semua kartu hasil atau hilang setelah disalin.
## v2.2.0

Rilis penyempurnaan dan portabilitas: mulai lebih cepat dengan template, nyaman dibaca di lebih banyak perangkat, dan proyek bisa dipindah antar browser.

### Fitur baru

- **Template proyek.** Preset wawancara, kuliah, podcast, dan rapat menetapkan bahasa, model, task, format, dan tampilan dalam satu klik.
- **Impor folder.** Tambahkan semua file yang didukung dari satu folder sekaligus.
- **Proyek portabel.** Ekspor semua proyek sebagai satu berkas JSON dan impor di perangkat lain.
- **Kontras dan kepadatan.** Atur kontras tinggi, jarak ringkas, dan ukuran teks dari palette perintah.
- **Overlay pintasan.** Tekan ? untuk daftar pintasan keyboard.
- **Tampilan berbagi dwibahasa.** Tautan hanya-baca bisa beralih antara teks asli dan terjemahan.

### Peningkatan

- **Transisi halaman.** Navigasi memakai view transitions bila didukung dan tetap instan bila gerakan dikurangi.
- **Preferensi tersimpan.** Kontras, kepadatan, dan ukuran teks tetap ada setelah halaman dimuat ulang.

### Perbaikan bug

- **Transisi terpotong tidak menghasilkan error.** View transitions yang terhenti ditangani tanpa error konsol.
## v2.1.0

Koe kini bisa menerjemahkan transkrip selesai ke Bahasa Indonesia dan beberapa bahasa lain, seluruhnya di perangkat.

### Fitur baru

- **Terjemahan Indonesian.** Whisper menghasilkan transkrip English dulu, lalu model OPUS-MT offline menerjemahkannya ke Indonesian. Model diunduh sekali dan tetap tersimpan.
- **Bahasa lain.** French, Spanish, dan German memakai jalur dua tahap yang sama. Opsi NLLB multilingual besar tersedia dengan peringatan ukuran dan lisensi.
- **Tampilan dwibahasa.** Pilih asli, terjemahan, atau keduanya. Edit tetap pada teks asli agar terjemahan tidak tertimpa.
- **Ekspor dwibahasa.** SRT, VTT, CSV, dan Markdown bisa membawa teks asli dan terjemahan sekaligus.
- **Glosarium proyek.** Daftar nama dan istilah produk yang harus tetap utuh saat diterjemahkan.
- **Cache terjemahan.** Segmen identik diterjemahkan sekali lalu dipakai ulang.
- **Bahasa terdeteksi.** UI menampilkan bahasa yang terdeteksi Whisper dan bisa diganti sebelum transkripsi.
- **Kredit model.** Manajer model mencantumkan tiap model terjemahan beserta sumber, ukuran, dan lisensinya.

### Peningkatan

- **Penjelasan dua tahap.** Panel pengaturan menjelaskan kenapa Indonesian butuh model kedua sementara English tetap native di Whisper.
- **Path ONNX Runtime lokal.** Worker terjemahan memakai file WASM yang dihosting sendiri sehingga CSP ketat tetap berlaku.

### Perbaikan bug

- **Kegagalan terjemahan tidak diam lagi.** Progres, error, dan selesainya terjemahan kini ditampilkan di header hasil.
## v2.0.0

Rilis tonggak: viewer offline jadi pemutar lengkap, waktu segmen bisa diedit, dan pilihan model lebih mudah dinilai.

### Fitur baru

- **Viewer 2.0.** Halaman HTML mandiri kini memuat kata karaoke, pencarian transkrip, kecepatan putar, tombol bab, toggle terang dan gelap, serta tata letak cetak.
- **Pemangkasan segmen.** Mode fokus menampilkan kolom waktu mulai dan selesai tiap segmen, sehingga perbaikan timing tidak perlu memutar ulang seluruh file.
- **Cetak transkrip.** Header hasil mencetak tata letak baca bersih tanpa elemen antarmuka aplikasi.
- **Rekomendasi model.** Manajer model menandai model yang disarankan dan menampilkan kesiapan offline di samping tiap model tertanam.
- **Estimasi unduhan.** Unduhan model menampilkan perkiraan waktu tersisa berdasarkan kecepatan progres.

### Peningkatan

- **Keamanan viewer.** Semua judul, kata, dan bab diekspor dengan escaping HTML sebelum masuk ke halaman mandiri.
- **Metadata dalam ZIP.** Setiap arsip menyimpan file pengaturan bersama transkrip, Markdown, bab, dan viewer.

### Perbaikan bug

- **Dependensi ekspor diperbaiki.** Viewer mandiri kini menerima timestamp kata dan bab terkini, bukan pemutar kosong.
## v1.9.0

Koe berubah jadi ruang kerja: transkrip selesai tersimpan di perangkat, edit punya riwayat, dan palette perintah menjangkau semua aksi.

### Fitur baru

- **Pustaka proyek.** Transkrip selesai tersimpan di IndexedDB dan bisa dibuka ulang dari Beranda atau Proyek beserta pengaturannya dan audio bila disimpan.
- **Simpan otomatis dan catatan.** Nama, catatan, dan status favorit tersimpan otomatis; pekerjaan selesai tetap ada setelah halaman dimuat ulang.
- **Urungkan dan ulangi.** Edit transkrip, geser timestamp, pembersihan, dan cari ganti bisa dibatalkan.
- **Alat edit.** Cari ganti dengan regex dan pembedaan huruf, pembersihan teks, deteksi pengulangan, pembuatan bab, penetapan pembicara, pisah dan gabung, serta ekspor klip WAV dari rentang A-B.
- **Preset ekspor.** Markdown dengan bab, baris caption pendek, dan paragraf bersih melengkapi daftar format yang sudah ada.
- **Tautan berbagi.** Transkrip hanya-baca terkompresi dikirim lewat hash URL; tidak ada yang diunggah.
- **Palette perintah.** Ctrl K membuka daftar aksi navigasi dan hasil yang bisa dicari.
- **Halaman Beranda dan Proyek.** Pekerjaan terbaru, pencarian, favorit, pengukur penyimpanan, dan pengaturan audio per proyek.

### Peningkatan

- **Token desain dan animasi.** Satu set variabel jarak, radius, dan durasi memakai permukaan baru; animasi aktif hanya bila pengguna mengizinkan gerakan.
- **Dialog native.** Palette dan kartu pertama kali memakai elemen dialog bawaan platform untuk fokus dan tombol Esc.
- **Profil perangkat.** UI menampilkan jumlah thread, memori, dan model yang disarankan, plus jalur hemat data yang menonaktifkan pemuatan model otomatis.
- **Arsip ZIP lebih lengkap.** Ekspor kini menyertakan Markdown, teks bab, metadata pengaturan, dan viewer mandiri.

### Perbaikan bug

- **Payload berbagi divalidasi.** Tautan rusak atau terlalu besar ditolak sebelum ditampilkan.
## v1.8.0

Rilis fokus: sorot kata karaoke, ekspor spreadsheet, dan timestamp tingkat kata yang benar-benar jalan di model tertanam.

### Fitur baru

- **Mode karaoke.** Ganti gaya subtitle ke Karaoke sebelum transkripsi dan setiap kata menyala saat diucapkan, dengan auto-scroll. Jalan di semua model.
- **Ekspor CSV.** Format keluaran kelima dengan timestamp per segmen; terbuka rapi di Excel berkat BOM.
- **Pemangkasan hening.** Jendela 30 detik yang hampir hening dilewati alih-alih diubah menjadi teks yang mengada-ada.
- **Pintasan keyboard.** Space mengaktifkan atau menghentikan pemutaran; / memfokuskan pencarian.
- **ZIP menyertakan viewer.** Arsip sekarang juga membawa halaman viewer mandiri masing-masing, siap dibagikan.

### Peningkatan

- **Timestamp kata benar-benar jalan.** Tiny dan Base tertanam kini memakai ekspor timestamped (sekitar 45 MB dan 81 MB), dan Small juga mengunduh build timestamped (sekitar 254 MB). Bundel sebelumnya tidak bisa menghasilkan timestamp tingkat kata.
- **Cache model offline lebih aman.** Service worker mengambil file model network-first dan hanya menyimpan content-type yang masuk akal, sehingga entri lama atau rusak dari unduhan terputus tidak disajikan selamanya.
## v1.7.0

Update besar untuk pengguna: ekspor viewer mandiri, geser timestamp, pasang koe sebagai PWA, dan pilih tema terang, gelap, atau ikut sistem.

### Fitur baru

- **Ekspor halaman viewer mandiri.** Halaman HTML self-contained dengan transkrip dan audio asli tertanam sebagai data URI. Buka offline di browser mana pun; tanpa dependency.
- **Geser timestamp.** Tombol untuk menggeser seluruh timestamp maju atau mundur 1 detik; berguna untuk rekaman yang mulai sebelum bagian yang ditranskripsi.
- **Pasang sebagai PWA.** Saat browser menawarkan, tombol Install muncul di header.
- **Tema: terang, gelap, atau sistem.** Tombol tiga posisi dengan label yang ramah keyboard.

## v1.6.0

Pembaruan iteraktif besar: waveform visual dengan klik-untuk-seek, tempel dari clipboard, transkripsi ulang dengan pengaturan sekarang, dan laju kata per menit.

### Fitur baru

- **Waveform dengan seek.** Waveform kanvas tampil di atas transkrip; klik di mana pun untuk melompat ke posisi itu dan lihat isi progress membara.
- **Tempel dari clipboard.** Tekan Ctrl+V di mana pun di halaman untuk memasukkan file audio atau video (misalnya tepat setelah menyalin rekaman).
- **Ulangi transkripsi.** File yang sudah selesai bisa ditranskripsi ulang dengan bahasa dan model sekarang tanpa dekode lagi.
- **Kata per menit.** Footer hasil sekarang menampilkan kata, segmen, dan kata per menit.

## v1.5.0

Pengalaman transkrip jauh lebih kaya: dengarkan berbarengan dengan audio, cari, edit langsung di daftar, dan pemulihan lebih baik dari kegagalan dekode.

### Fitur baru

- **Sinkron pemutaran.** Klik Dengarkan untuk mendengar audio dengan segmen aktif tersorot; klik timestamp mana pun untuk melompat ke sana.
- **Pencarian di transkrip.** Saring kecocokan, redupkan baris non-cocok, dan lompat ke hasil pertama.
- **Edit langsung.** Edit segmen mana pun langsung di daftar; ekspor mengikuti tulisan kamu.
- **Statistik kata dan segmen.** Footer hasil menampilkan jumlah kata dan segmen.
- **Pemulihan kegagalan dekode.** File yang tidak bisa didekode sekarang mencoba lagi dengan mendekode ulang file asli.

## v1.4.0

Pemakaian pertama lebih cepat: Tiny jadi default, model tertanam di-precache di latar belakang, dan panduan serta FAQ di dalam aplikasi lebih lengkap.

### Fitur baru

- **Panduan dan FAQ di dalam aplikasi.** Strip "Cara kerja koe" dengan empat langkah dan FAQ di halaman utama mencakup muat pertama, error, offline, pilihan model, privasi, dan file panjang.
- **Precache model saat kunjungan pertama.** Service worker menyimpan model Tiny dan Base di latar belakang setelah aplikasi dimuat, jadi kunjungan berikutnya dan pemakaian offline langsung.
- **Tiny jadi model default.** Sekitar setengah ukuran unduhan Base; paling cepat untuk pemakaian sehari-hari.

## v1.3.0

Model tertanam sekarang dimuat otomatis begitu file dipilih, jadi transkripsi langsung jalan tanpa langkah manual.

### Fitur baru

- **Muat otomatis saat file dilepas.** Saat file ditambahkan, model tertanam yang dipilih (Tiny atau Base) langsung dimuat di latar belakang; tidak perlu klik Muat model. Perangkat dengan RAM kurang dari 4 GB dan model Small tidak ikut muat otomatis; keduanya butuh aksi eksplisit.
- **Tidak ada muat ganda.** Permintaan muat model yang bersamaan digabungkan jadi satu muat per model.

## v1.2.0

Rilis ketahanan: kegagalan muat model sekarang bisa dipulihkan dari dalam aplikasi dengan tombol Coba lagi dan langkah-langkah terarah.

### Fitur baru

- **Pemulihan di dalam aplikasi untuk kegagalan muat model.** Error item sekarang menampilkan tombol Coba lagi dan rincian kegagalan; halaman Bantuan punya bagian Model gagal dimuat dengan langkah konkret.
- **Model tertanam tidak pernah menyentuh jaringan.** Tiny dan Base dimuat ketat dari origin situs; file hilang atau basi gagal seketika dengan pesan jelas, bukan menggantung.
- **Kebersihan cache model tertanam.** Entri cache remote yang basi untuk model tertanam dibersihkan sekali pada muat pertama agar unduhan terputus sebelumnya tidak menutupi salinan tertanam.

## v1.1.1

Perbaikan bug untuk antrean bersamaan dan pesan error muat yang lebih jelas.

### Perbaikan bug

- **Desync antrean saat klik cepat.** Memperbaiki klik beberapa tombol Mulai sekaligus yang membuat antrean nyangkut permanen; sekarang hanya satu transkripsi berjalan dalam satu waktu dan tombol Mulai nonaktif saat yang lain sedang berjalan.
- **Kata pesan error muat.** Pesan kegagalan model sekarang menyatakan model tidak bisa dimuat, bukan seolah masalah unduhan.

## v1.1.0

Transkripsi audio dan video ke teks yang gratis, tanpa batas, dan privat di browser kamu, sekarang dengan Tiny dan Base tertanam sehingga jalan offline sejak halaman pertama.

### Fitur baru

- **Model tertanam.** Tiny dan Base (default) disertakan dalam situs di `public/models`, dimuat dari origin sendiri; tidak perlu unduhan dan sepenuhnya offline pada kunjungan pertama.

### Peningkatan

- **Pengelola model diperbarui.** Tiny dan Base ditampilkan sebagai termasuk dalam aplikasi dan tidak bisa dihapus; hanya Small yang tampil sebagai on-demand.

## v1.0.0

Transkripsi audio dan video ke teks yang gratis, tanpa batas, dan privat, sepenuhnya di browser kamu, offline setelah model pertama diunduh.

### Fitur baru

- **Transkripsi di browser.** Audio dan video (wav, mp3, m4a, flac, ogg, mp4, mov, webm) didekode menjadi PCM 16 kHz mono dan ditranskripsi dengan Whisper ONNX (terkuantisasi) yang berjalan sebagai WebAssembly di dalam Web Worker.
- **Tiga model.** Tiny, Base (default) dan Small, diunduh saat dibutuhkan dari Hugging Face dan disimpan di cache browser untuk dipakai offline.
- **Antarmuka dwibahasa.** Inggris dan Indonesia, dengan tema terang dan gelap.
- **Format keluaran.** TXT, SRT, VTT, JSON (timestamp per segmen), dengan salin ke clipboard dan unduhan file.
- **Antrean batch.** Transkripsi beberapa file dan unduh semua hasil sebagai ZIP.
- **PWA yang bisa dipasang.** Web app manifest dan service worker untuk penggunaan offline setelah model pertama diunduh.
- **Pengelola model.** Lihat model mana yang tersimpan, berapa penyimpanan yang terpakai, dan hapus model yang tidak dibutuhkan.
- **Progress langsung.** Progress per jendela, segmen muncul bertahap, pembatalan antar jendela 30 detik.

### Peningkatan

- **Binary WASM di-host sendiri.** WASM ONNX Runtime disajikan dari origin situs; tidak ada CDN pihak ketiga saat runtime.
- **Content-Security-Policy ketat** dengan header COOP/COEP (cross-origin isolation) di `public/_headers` dan di preview lokal.
- **Pembatalan aman dari crash** dengan menghentikan dan membuat ulang worker.
- **Pemberitahuan memori rendah** pada perangkat dengan RAM kurang dari 4 GB.

### Perbaikan bug

- **Fallback path WASM.** Memperbaiki ONNX Runtime yang diam-diam memakai CDN jsdelivr ketika path WASM diset salah; situs sekarang hanya menyajikan file miliknya.
- **Kegagalan inisialisasi senyap.** Memperbaiki transkripsi yang menggantung tanpa pesan error ketika worker gagal inisialisasi; error sekarang ditampilkan.
