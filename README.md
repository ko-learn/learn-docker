# Learn Docker

An English-language website: Containers and Compose. Each chapter provides a concise explanation, small runnable examples together with their expected output, and a summary.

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
| `getting-started/` | What Is a Container, Managing Images and Containers, Registries and Image Tags |
| `image/` | Dockerfile Basics, Layers and the Build Cache, Multi-stage Builds, Build Context and .dockerignore |
| `data/` | Volumes and Data, Networking Between Containers, Backing Up and Restoring Volumes, Container Logs and Monitoring |
| `compose/` | Compose Basics, Environment and Healthchecks, Profiles and Override Files in Compose |
| `secure/` | Non-root and Secrets, Small Images with Multi-stage Builds, Scanning Images for Vulnerabilities |
| `agent/` | A Sandbox for AI Agents, Debugging a Container, An Isolated Workspace for Agents |

The order of chapters in the sidebar is controlled by `sidebar.order` in each file's frontmatter.

## Deploying to GitHub Pages

1. Push this repository to GitHub under the name **`learn-docker`**. The name must match `base` in `astro.config.mjs`.
2. In the repository settings, go to **Settings > Pages > Build and deployment** and set **Source** to **GitHub Actions**.
3. Every push to the `main` branch runs `.github/workflows/deploy.yml`, and the site is published at `https://ko-learn.github.io/learn-docker/`.
