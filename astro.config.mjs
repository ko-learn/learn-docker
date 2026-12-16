// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import { readFileSync } from 'node:fs';

const section = (label, directory) => ({ label, items: [{ autogenerate: { directory } }] });

export default defineConfig({
	// GitHub Actions sets the owner; locally it falls back to a placeholder.
	site: `https://${(process.env.GITHUB_REPOSITORY_OWNER ?? 'username').toLowerCase()}.github.io`,
	// Must match the repository name (project page: <owner>.github.io/learn-docker).
	base: '/learn-docker',
	integrations: [
		starlight({
			title: 'Learn Docker',
			description: "Belajar Docker dalam bahasa Indonesia: image, container, Dockerfile, volume, network, Compose, image kecil dan aman, serta sandbox untuk AI agent.",
			defaultLocale: 'root',
			locales: { root: { label: 'Bahasa Indonesia', lang: 'id' } },
			lastUpdated: false,
			editLink: { baseUrl: 'https://github.com/ko-learn/learn-docker/edit/main/' },
			customCss: ['./src/styles/fonts.css', './src/styles/custom.css'],
			components: { Footer: './src/components/Footer.astro', ThemeSelect: './src/components/ThemeSelect.astro' },
			head: [{ tag: 'meta', attrs: { name: 'theme-color', content: 'hsl(207 70% 48%)' } }, { tag: 'meta', attrs: { property: 'og:image', content: 'https://ko-learn.github.io/learn-docker/og.png' } }, { tag: 'meta', attrs: { name: 'twitter:image', content: 'https://ko-learn.github.io/learn-docker/og.png' } }, { tag: 'script', content: "(function(){try{var f=localStorage.getItem('reading-font');if(f==='inter'||f==='plex'||f==='serif')document.documentElement.dataset.font=f;}catch(e){}})();" }, { tag: 'script', content: readFileSync(new URL('./src/progress.js', import.meta.url), 'utf8') }],
			sidebar: [
				section('Mulai', 'getting-started'),
				section('Image', 'image'),
				section('Data dan Jaringan', 'data'),
				section('Compose', 'compose'),
				section('Aman', 'secure'),
				section('Untuk Agent', 'agent'),
			],
		}),
	],
});
