# Open Source & Data Attributions

Aplikasi **RotaTL** menggunakan beberapa dataset, pustaka kode, dan media terbuka (open-source) untuk menyajikan peta interaktif dan panduan transportasi Timor-Leste.

---

## Ringkasan Analisis Lisensi

| Pertanyaan | Jawaban / Ketentuan |
| :--- | :--- |
| **1. Boleh untuk proyek publik/komersial?** | **KODE: BOLEH.** Kode RotaTL berlisensi [MIT](LICENSE), dan pustakanya mengikuti lisensi di bagian 5. **DATA & FOTO: IKUTI SUMBERNYA.** Lisensi MIT tidak mencakup data dan foto pihak ketiga, dan tidak semua sumber menyatakan izin pakai ulang (lihat bagian 2). |
| **2. Wajib menyertakan atribusi/kredit?** | **WAJIB.** Atribusi OpenStreetMap dan Wikimedia Commons harus tetap ditampilkan di peta dan media terkait. Sebutkan juga sumber data rute. |
| **3. Wajib open source (copyleft)?** | **TIDAK UNTUK KODE UTAMA.** Pustaka MIT memperbolehkan kode aplikasi bersifat tertutup/bebas. Hanya data geospasial ODbL dan media turunan CC BY-SA yang dimodifikasi yang mengikuti prinsip ShareAlike. |

---

## 1. Peta & Data Geospasial

- **Sumber:** [OpenStreetMap](https://www.openstreetmap.org/)
- **Lisensi:** Open Database License (ODbL)
- **Format Atribusi:**
  ```html
  &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors
  ```

---

## 2. Data Rute Transportasi

| Data | Sumber | Ketentuan pakai ulang |
| :--- | :--- | :--- |
| Jalur 13 rute microlet Dili (`src/data/diliMicroletRoutes.js`) | [Totally Timor: Dili microlet routes](https://totallytimor.com/dili-microlet-routes/) | Halamannya tidak mencantumkan lisensi atau izin pakai ulang (dicek 23 Desember 2026). Minta izin ke Totally Timor sebelum memakai ulang data ini. |
| 11 rute bus regional (`src/data/regionalBusRoutes.js`) | Dokumen Asian Development Bank (ADB) 54334-001 (`54334-001-tacr-en_0.pdf`) | Belum dapat diperiksa: dokumennya sudah tidak tersedia di situs ADB (dicek 23 Desember 2026). Ikuti ketentuan ADB. |
| Rute, terminal, dan informasi destinasi lainnya (`src/data/sampleData.js`) | Tautan pada kolom `sourceUrl` tiap data | Ikuti ketentuan tiap sumber. |

---

## 3. Foto & Gambar Destinasi

### Wikimedia Commons

- **Sumber:** [Wikimedia Commons API](https://commons.wikimedia.org/)
- **Lisensi:** Berbeda untuk tiap foto (CC BY, CC BY-SA, atau Public Domain). Lisensinya tampil pada foto di aplikasi.
- **Format Atribusi:**
  ```text
  Foto oleh [Nama Pencipta] via Wikimedia Commons / CC BY-SA 4.0
  ```

### Unsplash

- **Sumber:** [Unsplash](https://unsplash.com/)
- **Lisensi:** [Unsplash License](https://unsplash.com/license)
- **Penggunaan:** Foto ilustrasi selama foto asli dimuat atau jika foto asli tidak tersedia.

---

## 4. Font

- **Inter & Lora:** SIL Open Font License 1.1, dimuat melalui Google Fonts

---

## 5. Pustaka & Framework Kode

- **React & React DOM:** MIT License (© Meta Platforms, Inc.)
- **Vite:** MIT License (© Yuxi (Evan) You)
- **Leaflet:** BSD 2-Clause License (© Volodymyr Agafonkin, © CloudMade)
- **React Leaflet:** [Hippocratic License 2.1](https://firstdonoharm.dev/version/2/1/license/) (© Paul Le Cam and contributors). Lisensi ini memuat syarat penggunaan etis, jadi berbeda dari MIT.
- **Tailwind CSS:** MIT License (© Tailwind Labs Inc.)
- **Lucide React Icons:** ISC License (© Lucide Icons and Contributors)
- **Three.js:** MIT License (© three.js authors)
- **Firebase Web SDK:** Apache License 2.0 (© Google LLC)

---

*Dokumen ini mencatat sumber dan lisensi pihak ketiga pada proyek RotaTL.*
