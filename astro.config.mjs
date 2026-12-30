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
			components: { SiteTitle: './src/components/SiteTitle.astro', Search: './src/components/Search.astro', PageTitle: './src/components/PageTitle.astro' },
			defaultLocale: 'ja',
			locales: { root: { label: '日本語', lang: 'ja' } },
			sidebar: [
			{ label: '妊娠・出産', items: [{ autogenerate: { directory: 'pregnancy' } }] },
			{ label: '食事', items: [{ slug: 'feeding/weaning-start' }, { slug: 'feeding/weaning-stages' }, { slug: 'feeding/milk-types' }] },
			{ label: '健康・病気', items: [{ slug: 'health/body-temperature' }, { slug: 'health/vaccination' }, { slug: 'health/emergency-contacts' }, { slug: 'health/online-medical' }, { slug: 'health/baby-illnesses' }] },
			{ label: '発達', items: [{ autogenerate: { directory: 'development' } }] },
			{ label: '毎日のお世話', items: [{ autogenerate: { directory: 'daily-care' } }] },
			{ label: '遊び・学び', items: [{ autogenerate: { directory: 'play' } }] },
			{ label: '行動・心・しつけ', items: [{ autogenerate: { directory: 'behavior' } }] },
			{ label: '保育園・幼稚園・学校', items: [{ autogenerate: { directory: 'school' } }] },
			{ label: '親の体と心', items: [{ slug: 'parents/postpartum-depression' }] },
			{ label: 'このwikiについて', items: [{ slug: 'meta/editorial-policy' }, { slug: 'meta/article-template' }] },
			],
		}),
	],
});
