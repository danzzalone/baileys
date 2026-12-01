# AZAZEL Baileys — Update 1 Desember 2026

> **Info Update Baileys : t.me/azazelnewera**  
> **Tanggal Rilis / New Update:** **1 Desember 2026**

---

## Portofolio Owner

* **Nama:** DanzzNotAlone
* **WhatsApp:** `085151963918`
* **Telegram:** `t.me/DanzzNotAlone`
* **Channel Info Update Baileys:** `t.me/azazelnewera`

---

## Petunjuk Penulisan Pada package.json

```json
{
  "dependencies": {
    "@whiskeysockets/baileys": "github:danzzalone/baileys",
    "jimp": "^1.6.1"
  }
}```

---

## Ringkasan Arsitektur & Konsol Bersih

* **Banner Awal Sekali Saja (`once`):** Saat pertama kali `AZAZEL Baileys` di-load di awal start, banner hanya menampilkan **tulisan `AZAZEL`** beserta informasi channel update **`Info Update Baileys : t.me/azazelnewera`** dan log *What's New?*, lalu langsung menyerahkan kendali output ke script utama bot WhatsApp tanpa memunculkan log internal Baileys dan tanpa menghalangi console murni script bot WA.
* **Struktur Terpecah & Anti-Colong Internal:** Kode dibagi ke dalam banyak modul kecil di folder `WAProto/`, `Defaults/`, `Utils/`, dan `Socket/` dengan segel integritas internal (`vault_guard.js` & `codec_ring.js`) agar struktur terorganisasi dan aman dari penyalinan mentah satu blok.

---

## Daftar Fitur & Support (*What's New? — 1 Desember 2026*)

1. **Update WaProto.proto (Supp All msg):** Skema protobuf diperbarui untuk mendukung berbagai tipe pesan, konteks, lokasi, serta payload terenkripsi/terlindung.
2. **Fix pesan tidak terkirim di PV:** Normalisasi JID private chat (`@s.whatsapp.net`), validasi penerima, dan penanganan retry otomatis pada pesan 1:1.
3. **Add layer GraphQL & Wamo:** Eksekusi kueri `w:graphql` serta konfigurasi/layanan `wamo` terstruktur.
4. **Add layer Privacy:** Pengambilan dan pembaruan pengaturan privasi akun WhatsApp.
5. **Add layer Interop:** Pemeriksaan dan sinkronisasi pengguna lintas platform/interop.
6. **Add Message Builder (vCard/kontak):** Pembuat pesan kontak vCard (`BEGIN:VCARD` ... `END:VCARD`) lengkap dengan nomor & `waid`.
7. **Add USync Business, Picture, Text Status, Sidelist & Feature:** Sinkronisasi USync untuk `business`, `picture`, `status`, `sidelist`, dan `feature`.
8. **Add Sticker Pack & Sticker Metadata (butuh ffmpeg):** Konversi media ke WebP `512x512` beserta metadata `packname`, `author`, dan dukungan animasi via `ffmpeg`.
9. **Add dukungan Raw Proto Message:** Pengiriman & pembangunan payload `proto.Message` mentah secara langsung.
10. **Add useSqliteAuthState (Node 22.5+):** Penyimpanan kredensial dan signal keys berbasis SQLite native (`node:sqlite` / `DatabaseSync`) dengan mode WAL dan transaksi aman.
11. **Add Store save/load ke file:** Menyimpan dan memuat ulang `chats`, `contacts`, dan `messages` ke/dari file JSON.
12. **Add cstoken untuk chat private 1:1 (matikan dengan `{ cstoken: false }`):** Aktif secara default untuk chat private 1:1 dan bisa dimatikan per-pesan atau global dengan `{ cstoken: false }`.
13. **Fix nama file USync (`ERR_MODULE_NOT_FOUND` di Linux):** Penamaan modul konsisten huruf kecil (`usync.js`) untuk mencegah `ERR_MODULE_NOT_FOUND` pada sistem file Linux yang case-sensitive.
14. **Fix penanganan error GraphQL:** Pembungkusan error GraphQL dengan kode & konteks penyebab (`cause`) yang jelas.
15. **Add transport MEX (`executeWMexQuery`):** Transport kueri `w:mex` dengan `query_id` dan variabel JSON.
16. **Add passkey (registrasi & pembayaran):** Dukungan challenge/aksi registrasi dan pembayaran passkey.
17. **Add blocklist (`blockContact`, `unblockContact`):** Fungsi pemblokiran dan pembukaan blokir kontak.
18. **Add sendRichMessage versi baru:** Pembuat & pengirim pesan kaya format (`title`, `body`, `footer`, `contextInfo`, `buttons`).
19. **Add opsi `isSecret` & `isProtected`:** Flag keamanan pesan (`messageSecret` & `disappearingMode` / proteksi konteks).
20. **Fix field 117 protobuf:** Pembersihan/sanitasi otomatis field `117` pada node XML & objek protobuf untuk mencegah error parsing/render.
21. **Anti error 404:** Mekanisme retry cerdas dengan backoff saat menemui respons/error `404` / not found.
22. **Anti timeout:** Pembatas waktu eksekusi (`withAntiTimeout`) dengan pembersihan timer yang aman agar proses tidak menggantung.
23. **Anti close/log out:** Penanganan event `connection.update` saat `close` / `loggedOut` agar pemulihan sesi lebih terkendali.
24. **Anti ban dengan whatsapp bridge:** Antrean pengiriman berbasis jembatan/bridge (`bridge_guard.js`) dengan jeda antar-pesan dan batas laju per menit.
25. **Fast pairing:** Permintaan pairing code cepat dengan timeout terkontrol (`fastPair`).
26. **Fix kirim pesan ke target nomor tidak terkirim:** Normalisasi nomor HP menjadi JID dan verifikasi target sebelum pengiriman.
27. **Fix berhasil join grub tetapi pesan tidak terkirim:** Sinkronisasi metadata grup setelah join (`joinAndSend`) sebelum mengirim pesan pertama.
28. **Support function invisible:** Generator payload karakter tak terlihat (`buildInvisiblePayload`).
29. **Support font/emoji aneh:** Dukungan teks Unicode/emoji khusus dan transformasi gaya huruf (`buildUnicodeStyledText`).
30. **Support forward message:** Penerusan pesan dengan metadata `isForwarded` dan `forwardingScore`.
31. **Support kirim sticker wa dengan audio (new) & Support new audio sticker:** Pembuatan stiker WebP dipadukan dengan track audio Opus/OGG via `ffmpeg` (`createAudioStickerBundle` & `sendAudioSticker`).
32. **Support multi pairing, multi sender:** Pengelola multi-sesi (`createMultiSessionManager`) untuk menangani banyak pairing dan banyak pengirim/sender.
33. **Support tag meta:** Dukungan penyebutan/tag `@meta` (`buildMetaMentionMessage`).
34. **Support link:** Pengiriman tautan/link dengan pratinjau metadata (`buildLinkPreviewMessage`).
35. **Support maps location:** Pengiriman koordinat lokasi peta (`buildMapsLocationMessage`).
36. **Support tag status pribadi:** Pengiriman status ke `status@broadcast` dengan daftar penerima (`sendPrivateStatus`).
37. **Support status grub:** Pengiriman pesan berformat status ke grup (`sendGroupStatus`).
38. **Support all provider:** Provider default **`Chrome`**, serta dukungan provider lain seperti `Linux`, `MacOS`, `Ubuntu`, `Windows`, `Desktop`, maupun kustom.
39. **Support pop up message JavaScript dengan backsound:** Generator payload pop-up interaktif berbasis skrip/backsound (`buildJsPopupWithBacksound`).
40. **Support pesan berwarna:** Formatter teks berwarna/terformat (`buildColoredMessage`).
41. **Support function report account whatsapp & grub whatsapp:** Utilitas pelaporan akun/kontak dan grup WhatsApp (`reportWhatsAppAccount`, `reportWhatsAppGroup`).
42. ***noSelfSync*:**
    > simpel nya pesan di invalid kan supaya sender tidak terkena efek bug.

    Contoh penggunaan:
    ```javascript
    await client.sendMessage(m.chat, {
      text: "Hello"
    }, { noSelfSync: true });
    ```
