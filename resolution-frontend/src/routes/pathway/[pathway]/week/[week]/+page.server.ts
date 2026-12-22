import { error } from '@sveltejs/kit';
import { findWeek, pathwaySlug, renderMarkdown, weeks } from '$lib/curriculum';
import type { EntryGenerator, PageServerLoad } from './$types';

export const csr = false;

export const entries: EntryGenerator = () =>
	weeks.map((w) => ({ pathway: pathwaySlug(w.pathway), week: String(w.week) }));

export const load: PageServerLoad = ({ params }) => {
	const week = findWeek(params.pathway, Number(params.week));
	if (!week) error(404, 'Not found');
	return {
		pathwayId: week.pathway,
		weekNumber: week.week,
		title: week.title,
		html: renderMarkdown(week.content)
	};
};
