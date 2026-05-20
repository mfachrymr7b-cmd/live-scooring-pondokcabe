# Live Scoring - Pondok Cabe Golf & Country Club

Aplikasi live scoring golf untuk Pondok Cabe Golf & Country Club. Dibangun dengan Next.js, TypeScript, dan Tailwind CSS.

## Fitur

- **Leaderboard Live** - Papan skor real-time dengan ranking otomatis
- **Scorecard Digital** - Input skor per hole (18 hole) dengan indikator warna (Eagle, Birdie, Par, Bogey, dll)
- **Admin Panel** - Kelola tournament, tambah/hapus pemain
- **Responsive** - Tampilan optimal di desktop dan mobile
- **Data Persistence** - Data tersimpan di localStorage browser

## Halaman

| Halaman | URL | Keterangan |
|---------|-----|------------|
| Leaderboard | `/` | Papan skor publik |
| Admin | `/admin` | Kelola tournament & pemain |
| Scoring | `/scoring` | Pilih pemain & input skor |

## Memulai

```bash
npm install
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000) di browser.

## Cara Penggunaan

1. Buka halaman **Admin** (`/admin`)
2. Atur nama tournament dan tanggal
3. Tambahkan pemain (nama, handicap, group)
4. Buka halaman **Scoring** atau klik tombol "Score" di leaderboard
5. Input skor per hole untuk setiap pemain
6. Leaderboard akan otomatis terupdate

## Tech Stack

- [Next.js 16](https://nextjs.org) - React Framework
- [TypeScript](https://www.typescriptlang.org) - Type Safety
- [Tailwind CSS 4](https://tailwindcss.com) - Styling
- React Context + localStorage - State Management

## Deploy

Deploy ke [Vercel](https://vercel.com):

```bash
npm run build
```
