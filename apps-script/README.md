# Puzzle Kucing 3x3 — Google Apps Script

Versi permainan puzzle ini disediakan untuk dijalankan sebagai **Web App** di Google Apps Script. Fail dalam folder ini:

- `Code.gs` — pelayan (server) yang memaparkan `Index.html` apabila web app dibuka.
- `Index.html` — permainan penuh (HTML/CSS/JS), sama seperti versi `puzzle-game/index.html`, dengan tambahan `<base target="_top">` yang disyorkan oleh Google untuk `HtmlService`.
- `appsscript.json` — fail manifest projek (tetapan zon waktu & akses web app).

## Cara deploy (perlu akaun Google anda sendiri)

Saya tidak mempunyai akses kepada akaun Google anda, jadi langkah deploy perlu dibuat sendiri:

1. Pergi ke [script.google.com](https://script.google.com) dan klik **Projek Baharu**.
2. Padam kandungan lalai `Code.gs`, salin-tampal kandungan `Code.gs` daripada folder ini.
3. Klik **Fail → Baharu → Fail HTML**, namakan ia `Index` (huruf besar I, tanpa `.html`), salin-tampal kandungan `Index.html`.
4. Buka fail manifest: **Lihat (View) → Tunjukkan fail manifest**, kemudian salin kandungan `appsscript.json` ke dalamnya.
5. Klik **Deploy → Penggunaan Baharu (New deployment)**.
   - Jenis: **Aplikasi Web (Web app)**
   - Execute as: **Me**
   - Who has access: **Anyone**
6. Klik **Deploy**, benarkan kebenaran (authorize) yang diminta, dan salin URL Web App yang diberikan.
7. Buka URL tersebut untuk main — butang "Muat Naik Gambar" boleh terus digunakan untuk memuatkan gambar kucing anda.

### Alternatif: guna `clasp` (command line)

Jika anda pasang [clasp](https://github.com/google/clasp) dan log masuk (`clasp login`), anda boleh push terus dari folder ini:

```bash
cd apps-script
clasp create --type webapp --title "Puzzle Kucing 3x3"
clasp push
clasp deploy
```

Nota: permainan ini berjalan sepenuhnya di sisi pelanggan (client-side) — muat naik gambar hanya dibaca dalam pelayar (`FileReader`) dan tidak dihantar ke pelayan, jadi tiada kebenaran tambahan (Google API scopes) diperlukan.
