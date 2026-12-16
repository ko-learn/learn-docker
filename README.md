# Learn Docker

An Indonesian-language website: Container dan Compose. Each chapter provides a concise explanation, small runnable examples together with their expected output, and a summary.

Built with [Astro](https://astro.build) and [Starlight](https://starlight.astro.build). The site is published at https://ko-learn.github.io/learn-docker/.

## Running locally

```bash
npm install
npm run dev             # http://localhost:4321/learn-docker/
npm run build           # output in dist/
npm run preview
npm run lint            # checks the lessons (structure, length, register, links)
npm run check:examples  # runs the examples in the lessons and compares their output
```

`check:examples` requires Node.js 22.13 or later and Bash.

## Content structure

The lessons are located in `src/content/docs/`, with one folder per section:

| Folder | Topics |
|---|---|
| `getting-started/` | Apa Itu Container, Mengelola Image dan Container, Registry dan Tag Image |
| `image/` | Dockerfile Dasar, Layer dan Build Cache, Multi-stage Build, Build Context dan .dockerignore |
| `data/` | Volume dan Data, Jaringan antar Container, Mencadangkan dan Memulihkan Volume, Log dan Pemantauan Container |
| `compose/` | Compose Dasar, Environment dan Healthcheck, Profil dan Berkas Override di Compose |
| `secure/` | Non-root dan Rahasia, Image Kecil dengan Multi-stage, Memindai Kerentanan Image |
| `agent/` | Sandbox untuk AI Agent, Debugging Container, Lingkungan Kerja Terisolasi untuk Agent |

The order of chapters in the sidebar is controlled by `sidebar.order` in each file's frontmatter.

## Deploying to GitHub Pages

1. Push this repository to GitHub under the name **`learn-docker`**. The name must match `base` in `astro.config.mjs`.
2. In the repository settings, go to **Settings > Pages > Build and deployment** and set **Source** to **GitHub Actions**.
3. Every push to the `main` branch runs `.github/workflows/deploy.yml`, and the site is published at `https://ko-learn.github.io/learn-docker/`.
