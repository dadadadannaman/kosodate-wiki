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
			components: { SiteTitle: './src/components/SiteTitle.astro', Search: './src/components/Search.astro', Head: './src/components/Head.astro', Sidebar: './src/components/Sidebar.astro' },
			defaultLocale: 'ja',
			locales: { root: { label: '日本語', lang: 'ja' } },
			sidebar: [
			{ label: '妊娠・出産', items: [{ autogenerate: { directory: 'pregnancy' } }] },
			{ label: '食事', items: [{ autogenerate: { directory: 'feeding' } }] },
			{ label: '睡眠', items: [{ autogenerate: { directory: 'sleep' } }] },
			{ label: '健康・病気', items: [{ autogenerate: { directory: 'health' } }] },
			{ label: '発達', items: [{ autogenerate: { directory: 'development' } }] },
			{ label: '安全・事故防止', items: [{ autogenerate: { directory: 'safety' } }] },
			{ label: '毎日のお世話', items: [{ autogenerate: { directory: 'daily-care' } }] },
			{ label: '遊び・学び', items: [{ autogenerate: { directory: 'play' } }] },
			{ label: '行動・心・しつけ', items: [{ autogenerate: { directory: 'behavior' } }] },
			{ label: '保育園・幼稚園・学校', items: [{ autogenerate: { directory: 'school' } }] },
			{ label: 'お金・制度・手続き', items: [{ autogenerate: { directory: 'money' } }] },
			{ label: '親の体と心', items: [{ autogenerate: { directory: 'parents' } }] },
			{ label: '家族・分担・仕事', items: [{ autogenerate: { directory: 'family' } }] },
			{ label: 'グッズ・住まい・外出', items: [{ autogenerate: { directory: 'goods' } }] },
			{ label: 'このwikiについて', items: [{ autogenerate: { directory: 'meta' } }] },
			],
		}),
	],
});
