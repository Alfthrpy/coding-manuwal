# DSA Dojo (coding-manuwal)

Website belajar **Data Structures & Algorithms** berbahasa Indonesia, kode **Python + TypeScript**,
dari fondasi sampai siap menyelesaikan soal **Hard** di HackerRank/LeetCode.

> Status: kerangka (Sesi 01) selesai; konten dan desain menyusul. Target rilis v1.0 dalam 3–5 hari, dikerjakan per sesi agent.
> Live (setelah Sesi 01): https://petanihandal-ocr-services.hf.space

- 📐 Rencana lengkap: [`PLAN.md`](./PLAN.md)
- ✅ Progres & tugas per sesi: [`CHECKLIST.md`](./CHECKLIST.md)
- 🤖 Instruksi agent: [`CLAUDE.md`](./CLAUDE.md)
- ✍️ Panduan materi: [`docs/CONTENT_GUIDE.md`](./docs/CONTENT_GUIDE.md) ·
  template lesson: [`docs/LESSON_TEMPLATE.mdx`](./docs/LESSON_TEMPLATE.mdx)
- 🎨 Desain: [`docs/DESIGN.md`](./docs/DESIGN.md) · 🚀 Deploy: [`docs/DEPLOY_HF.md`](./docs/DEPLOY_HF.md)

## Prompt untuk memulai setiap sesi agent

```
Baca CLAUDE.md, lalu kerjakan sesi berikutnya yang belum selesai di CHECKLIST.md.
```

## Menjalankan secara lokal

Butuh Node 22 (`.nvmrc`) dan Python 3.11+.

```bash
npm install
pip install -r requirements-dev.txt
npm run dev        # dev server di http://localhost:4321
```

| Perintah        | Fungsi                                          |
| --------------- | ----------------------------------------------- |
| `npm run check` | `astro check` + `tsc --noEmit`                  |
| `npm test`      | vitest (snippet TS) + pytest (snippet Python)   |
| `npm run lint`  | prettier --check + ruff check + ruff format     |
| `npm run format`| rapikan semua file                              |
| `npm run build` | build statis ke `dist/`                         |
