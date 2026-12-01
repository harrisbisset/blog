/** the two accents, named as the theme names them (--color-cobalt, --color-marigold) */
export type colour_t = 'cobalt' | 'marigold';

const iso_date = /^(\d{4})-(\d{2})-(\d{2})$/;

/** "2026-05-20" -> "20/05/2026". Anything that isn't an ISO date is returned untouched. */
export function formatDate(date: string): string {
	const match = iso_date.exec(date);
	if (match == null) return date;

	const [, year, month, day] = match;
	return `${day}/${month}/${year}`;
}
