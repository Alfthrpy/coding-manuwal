# Sesi 03 (bagian non-UI) — 2026-12-03

Branch `s03-core`. Bagian UI dikerjakan terpisah (`docs/log/S03-ui.md`, branch `s03-ui`).

- Dikerjakan:
  - `src/content.config.ts`: schema frontmatter lesson (`lesson`, `signals`, `problems`) sesuai PLAN §5.2;
    `lessonSchema` dan `problemSchema` diekspor.
  - `src/lib/progress.ts` + test (12): `createStore` (storage bisa diinjeksi, tahan data rusak/storage diblokir),
    `get`, `toggleLesson`, `toggleProblem`, `subscribe`, `exportJSON`, `importJSON`; store browser `getStore()` dan
    event `dsa-dojo:progress` untuk sinkron antar tab.
  - `src/lib/lessons.ts` + test: scaffold lesson, parse frontmatter, validasi soal (format URL, duplikat,
    verified, minimal 4 soal, ada Hard untuk level menengah/lanjut). Duplikat antar lesson = warning, di dalam
    lesson = error.
  - `scripts/new-lesson.mjs` (`npm run new:lesson -- f1-04 sliding-window ["Judul"]`) dan
    `scripts/check-problems.mjs` (`npm run check:problems`, juga dijalankan di awal `npm run check`).
    Keduanya memakai logika di `src/lib/lessons.ts` lewat type-stripping Node 22.
  - Toolkit: `src/lib/toolkit.ts` + test, `src/components/ToolkitList.astro`, `toolkit.mdx`. Format
    `snippets/toolkit/<item>/meta.json`: `{ name, description, complexity?, lesson?, files: { py?, ts? } }`
    (nama file relatif di folder item). `export` dihapus saat tampil.
- Quality gate: check, test (34 TS + 3 py), lint, build lulus.
- Keputusan: dependensi `yaml` ditambah (devDependency, sudah transitif dari Astro). Halaman Toolkit memakai
  `<Code>` Starlight sementara; styling akhir mengikuti Sesi 03-ui.
- Belum beres: `ProblemList.tsx`, `LessonDone.tsx` (UI, memakai `src/lib/progress.ts`), header "stasiun" lesson
  yang memakai frontmatter baru, mengganti `<Code>` di ToolkitList dengan `CodeTabs`. Perlu sesi UI lanjutan
  setelah `s03-ui` dan `s03-core` di-merge.
- Handoff: lane 05+ memakai `npm run new:lesson` dan `npm run check:problems`.
