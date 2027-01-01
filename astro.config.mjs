// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
	site: 'https://dadadadannaman.github.io',
	base: '/kosodate-wiki',
	integrations: [
		starlight({
			title: '子育てwiki',
			customCss: ['./src/styles/custom.css'],
			tableOfContents: false,
			pagination: false,
			components: { SiteTitle: './src/components/SiteTitle.astro', Search: './src/components/Search.astro', PageTitle: './src/components/PageTitle.astro', Sidebar: './src/components/Sidebar.astro', Footer: './src/components/Footer.astro' },
			defaultLocale: 'ja',
			locales: { root: { label: '日本語', lang: 'ja' } },
			sidebar: [
			{ label: 'お気に入り', link: '/favorites/' },
			{ label: '妊娠・出産', collapsed: true, items: [{ autogenerate: { directory: 'pregnancy' } }] },
			{ label: '食事', collapsed: true, items: [{ slug: 'feeding/weaning-start' }, { slug: 'feeding/weaning-stages' }, { slug: 'feeding/milk-types' }, { slug: 'feeding/milk-amount' }] },
			{ label: '健康・病気', collapsed: true, items: [{ slug: 'health/body-temperature' }, { slug: 'health/vaccination' }, { slug: 'health/emergency-contacts' }, { slug: 'health/online-medical' }, { slug: 'health/baby-illnesses' }, { slug: 'health/diaper' }, { slug: 'health/head-shape' }, { slug: 'health/sleep-training' }, { slug: 'health/child-allergy' }, { slug: 'health/pacifier' }, { slug: 'health/co-sleeping' }, { slug: 'health/baby-bath' }, { slug: 'health/sids' }, { slug: 'health/head-turning-preference' }, { slug: 'health/neonatal-jaundice' }, { slug: 'health/shaken-baby' },
						{ slug: 'health/night-crying' },
						{ slug: 'health/sleep-regression' }, { slug: 'health/tooth-brushing' }, { slug: 'health/moisturizing' }] },
			{ label: '発達', collapsed: true, items: [{ autogenerate: { directory: 'development' } }] },
			{ label: '遊び・学び', collapsed: true, items: [{ autogenerate: { directory: 'play' } }] },
			{ label: '行動・心・しつけ', collapsed: true, items: [{ autogenerate: { directory: 'behavior' } }] },
			{ label: '保育園・幼稚園・学校', collapsed: true, items: [{ autogenerate: { directory: 'school' } }] },
			{ label: '親の体と心', collapsed: true, items: [{ slug: 'parents/postpartum-depression' }, { slug: 'parents/postpartum-period' }, { slug: 'parents/support-systems' }] },
			{ label: 'ノウハウ', collapsed: true, items: [{ autogenerate: { directory: 'knowhow' } }] },
			],
		}),
	],
});
