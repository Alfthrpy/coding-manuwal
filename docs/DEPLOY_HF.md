# Deploy ke Hugging Face Space

## Target

| | |
|---|---|
| Space | `PetaniHandal/ocr-services` — https://huggingface.co/spaces/PetaniHandal/ocr-services |
| URL situs | https://petanihandal-ocr-services.hf.space (base path `/`) |
| SDK | `docker`, `app_port: 7860` |
| Hardware | CPU Basic: 2 vCPU, 16 GB RAM, 50 GB disk (tidak persisten), gratis |

**Kondisi Space saat dicek (2026-12-03):** berisi app lama **"Hoax Tracer API"** (FastAPI: `app/`,
`Dockerfile`, `requirements.txt`), status `SLEEPING`, punya *Space secrets* untuk app lama dan **Storage
Bucket `PetaniHandal/ocr-services-storage` ter-mount di `/data`**.

**Keputusan pemilik: isi Space ditimpa seluruhnya** oleh DSA Dojo. Source app lama tetap ada di
GitHub `Alfthrpy/hoax-tracer`.

Langkah manual pemilik (sekali saja, dicatat juga di Sesi 01):
1. Buat **HF access token** (write) → simpan sebagai GitHub secret `HF_TOKEN` di repo `coding-manuwal`.
2. (Opsional, disarankan) Hapus secrets app lama di Space Settings, dan lepas bucket `/data` (tidak dipakai;
   bucket-nya sendiri tidak dihapus).
3. (Opsional) Ganti nama Space, mis. `dsa-dojo`. **Mengganti nama mengubah URL**, jadi perbarui
   `HF_SPACE` di workflow dan `site` di `astro.config.mjs`.

## Fakta dari dokumentasi HF (dicek 2026-12-03)

- Docker Space: `sdk: docker` di YAML frontmatter `README.md`; port default **7860** (`app_port`).
- Container berjalan sebagai **user ID 1000** → buat/pakai user uid 1000, `COPY --chown=...`.
- Disk **tidak persisten**: semua yang ditulis hilang saat restart (tidak masalah, situs statis).
- Hardware gratis **di-suspend bila tidak dipakai lama (mis. dua hari)** → kunjungan pertama setelah tidur
  ada *cold start* beberapa puluh detik. Space ini `gcTimeout` 172800 detik (48 jam).
- Membuat Docker/Gradio Space **baru** butuh plan berbayar (PRO). Static Space gratis untuk semua akun
  (`sdk: static`, `app_file`, opsional `app_build_command`) dan tidak tidur karena tidak memakai compute.
  → **Cadangan:** kalau Docker bermasalah, build yang sama (`dist/`) bisa ditaruh di Static Space baru.
- Sync dari GitHub Actions: secret `HF_TOKEN`; action resmi `huggingface/hub-sync` mencerminkan seluruh
  repo (tidak cocok, kita ingin hasil build). Untuk alur dengan build step, dokumentasi menyarankan
  memakai **`hf` CLI** langsung di workflow. Push via git: file > 10 MB butuh git-xet/LFS.

## Alur deploy (dibuat di Sesi 01)

```
push ke main ─► CI (check, lint, test, build)
             └─► deploy-hf.yml: npm ci && npm run build
                  ├─ susun folder hf-bundle/
                  │    ├─ README.md     (dari deploy/hf/README.md, berisi frontmatter Space)
                  │    ├─ Dockerfile    (dari deploy/hf/Dockerfile)
                  │    └─ dist/         (hasil build Astro)
                  └─ hf upload PetaniHandal/ocr-services hf-bundle . --repo-type space
                       + hapus file lama di Space yang tidak ada di bundle (cek flag `--delete`
                         di versi CLI saat ini, mis. --delete "*")
```

`deploy/hf/README.md`:

```yaml
---
title: DSA Dojo
emoji: 🧭
colorFrom: gray
colorTo: red
sdk: docker
app_port: 7860
pinned: false
---
```

`deploy/hf/Dockerfile` (hanya menyajikan file statis; build sudah terjadi di GitHub Actions):

```dockerfile
FROM node:22-alpine
# image node sudah punya user "node" dengan uid 1000 (sesuai syarat HF)
RUN npm install -g serve@14
USER node
WORKDIR /home/node/app
COPY --chown=node:node dist ./dist
EXPOSE 7860
CMD ["serve", "dist", "--listen", "7860", "--no-clipboard"]
```

Catatan:
- Pastikan `serve` menyajikan halaman 404 Astro dan URL tanpa `.html` (cek di Sesi 01, tambahkan
  `dist/serve.json` bila perlu).
- Workflow memakai `concurrency` agar dua deploy tidak bertabrakan saat banyak PR lane di-merge.
- Setelah deploy, workflow melakukan *smoke test*: `curl` ke URL Space sampai 200 (dengan retry, karena
  build Docker di HF butuh waktu), lalu cek `<title>` berisi "DSA Dojo".
- Kalau HF tidak bisa dijangkau dari sesi agent, minta pemilik mengizinkan host `huggingface.co` di
  environment `coding-manuwal` (sudah diizinkan per 2026-12-03).
