// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
	site: 'https://dadadadannaman.github.io',
	base: '/kosodate-wiki',
	integrations: [
		starlight({
			title: '子育てwiki（試作）',
			customCss: ['./src/styles/custom.css'],
			tableOfContents: false,
			components: { SiteTitle: './src/components/SiteTitle.astro', Search: './src/components/Search.astro' },
			defaultLocale: 'ja',
			locales: { root: { label: '日本語', lang: 'ja' } },
			sidebar: [
			{ label: '妊娠・出産', link: '/pregnancy/' },
			{ label: '食事', link: '/feeding/' },
			{ label: '健康・病気', link: '/health/' },
			{ label: '発達', link: '/development/' },
			{ label: '毎日のお世話', link: '/daily-care/' },
			{ label: '遊び・学び', link: '/play/' },
			{ label: '行動・心・しつけ', link: '/behavior/' },
			{ label: '保育園・幼稚園・学校', link: '/school/' },
			{ label: '親の体と心', link: '/parents/' },
			{ label: 'このwikiについて', link: '/meta/' },
			],
		}),
	],
});
