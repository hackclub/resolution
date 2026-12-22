import GithubSlugger from 'github-slugger';
import { Marked } from 'marked';
import sanitizeHtml from 'sanitize-html';
import curriculum from '$lib/content/curriculum.json';
import { PATHWAYS } from '$lib/pathways';

export interface Week {
	pathway: string;
	week: number;
	title: string;
	prizeImageUrl: string | null;
	content: string;
}

export const weeks: Week[] = curriculum;

export const pathwaySlug = (id: string) => id.toLowerCase();

export const pathwaysWithWeeks = () =>
	PATHWAYS.map((p) => ({
		...p,
		slug: pathwaySlug(p.id),
		weeks: weeks
			.filter((w) => w.pathway === p.id)
			.map(({ week, title, prizeImageUrl }) => ({ week, title, prizeImageUrl }))
	}));

export const findWeek = (slug: string, week: number) =>
	weeks.find((w) => pathwaySlug(w.pathway) === slug && w.week === week);

const SANITIZE: sanitizeHtml.IOptions = {
	allowedTags: [
		...sanitizeHtml.defaults.allowedTags,
		'img',
		'details',
		'summary',
		'h1',
		'h2',
		'iframe'
	],
	allowedAttributes: {
		h1: ['id'],
		h2: ['id'],
		h3: ['id'],
		h4: ['id'],
		h5: ['id'],
		h6: ['id'],
		a: ['href', 'name', 'title', 'rel'],
		img: ['src', 'alt', 'title', 'width', 'height'],
		iframe: ['src', 'width', 'height', 'title', 'allowfullscreen'],
		code: ['class'],
		'*': ['align']
	},
	// some authored images point at relative paths that never existed on the site
	exclusiveFilter: (frame) => frame.tag === 'img' && !/^https?:\/\//.test(frame.attribs.src ?? ''),
	allowedIframeHostnames: ['www.youtube.com', 'www.youtube-nocookie.com'],
	allowedSchemes: ['https', 'http', 'mailto'],
	transformTags: {
		a: sanitizeHtml.simpleTransform('a', { rel: 'noopener noreferrer' })
	}
};

export const renderMarkdown = (source: string) => {
	const slugger = new GithubSlugger();
	const html = new Marked({
		renderer: {
			heading({ tokens, depth, text }) {
				return `<h${depth} id="${slugger.slug(text)}">${this.parser.parseInline(tokens)}</h${depth}>\n`;
			}
		}
	}).parse(source, { async: false });
	return sanitizeHtml(html, SANITIZE);
};
