export function formatMonths(m: number): string {
	if (m < 12) return `${m}か月`;
	const y = Math.floor(m / 12);
	const r = m % 12;
	return r === 0 ? `${y}歳` : `${y}歳${r}か月`;
}
export function formatAgeRange(min?: number, max?: number): string | null {
	if (min === undefined && max === undefined) return null;
	if (min !== undefined && max !== undefined) return `${formatMonths(min)}〜${formatMonths(max)}`;
	if (min !== undefined) return `${formatMonths(min)}〜`;
	return `〜${formatMonths(max as number)}`;
}
