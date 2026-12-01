import fs from 'node:fs';
import path from 'node:path';
import parseFrontmatter from 'frontmatter-md';
import tagDescriptions from '../content/newsTags.js';
import authors from '../content/newsAuthors.js';
import { marked, renderer, resolvePageImage, assignHeadingIds, addHeadingAnchors, slugify, getExternalRel, parseDMYDate } from './markdown.js';

const NEWS_DIR = path.join(import.meta.dirname, '../content/news');

const SOURCES = {
	oficjalne: { slug: 'oficjalne', label: 'blog.meshcore.io', description: 'Oficjalny blog projektu MeshCore.' },
	spolecznosc: { slug: 'spolecznosc', label: 'MeshCore Polska', description: 'Treść przygotowana przez społeczność MeshCore Polska.' },
};

let posts, tags, lastModified;
let postMap, tagMap;

const build = () => {
	posts = [];
	postMap = new Map();
	tagMap = new Map();

	for (const dir of fs.readdirSync(NEWS_DIR, { withFileTypes: true })) {
		if (!dir.isDirectory()) continue;

		const source = SOURCES[dir.name];
		if (!source) throw new Error(`Nieznane źródło newsów: ${dir.name}`);

		for (const file of fs.readdirSync(path.join(NEWS_DIR, dir.name))) {
			if (!file.endsWith('.md')) continue;

			const slug = file.slice(0, -3);
			const raw = fs.readFileSync(path.join(NEWS_DIR, dir.name, file), 'utf8');
			const { data, content } = parseFrontmatter(raw);
			if (data.sourceUrl && !Object.hasOwn(authors, data.sourceAuthor)) {
				throw new Error(`content/news/${dir.name}/${file}: pole sourceUrl wymaga pola sourceAuthor z content/newsAuthors.js`);
			}

			const tokens = marked.lexer(content);
			assignHeadingIds(tokens);
			addHeadingAnchors(tokens);

			const postTags = (data.tags || []).map(label => ({ label, slug: slugify(label) }));
			const date = parseDMYDate(data.updatedAt || data.createdAt);
			const tagSlug = postTags.length ? postTags[0].slug : null;

			const post = {
				slug,
				title: data.title,
				description: data.description || '',
				featured: data.featured === true,
				source,
				sourceUrl: data.sourceUrl || null,
				sourceAuthor: data.sourceUrl ? authors[data.sourceAuthor] : null,
				sourceRel: data.sourceUrl ? getExternalRel(data.sourceUrl) : null,
				tagSlug,
				canonical: tagSlug ? `/aktualnosci/${tagSlug}/${slug}` : `/aktualnosci/${slug}`,
				createdAt: data.createdAt || null,
				updatedAt: data.updatedAt || null,
				publishedAt: parseDMYDate(data.createdAt),
				date,
				tags: postTags,
				html: marked.parser(tokens, { renderer }),
				image: resolvePageImage(data, tokens, `content/news/${dir.name}/${file}`),
				themeColor: data.themeColor || null,
				markdown: content,
			};

			posts.push(post);
			postMap.set(slug, post);

			for (const tag of postTags) {
				if (!tagMap.has(tag.slug)) tagMap.set(tag.slug, { slug: tag.slug, label: tag.label, description: tagDescriptions[tag.slug] || '', posts: [] });
				tagMap.get(tag.slug).posts.push(post);
			}
		}
	}

	posts.sort((a, b) => b.publishedAt - a.publishedAt);
	for (const tag of tagMap.values()) tag.posts.sort((a, b) => b.publishedAt - a.publishedAt);

	tags = [...tagMap.values()].sort((a, b) => b.posts.length - a.posts.length || a.label.localeCompare(b.label, 'pl'));
	lastModified = posts.reduce((acc, p) => (!acc || p.date > acc ? p.date : acc), null);
};

const isDev = process.env.NODE_ENV !== 'production';
const ensureFresh = () => { if (isDev) build(); };

build();

export default {
	get posts() { ensureFresh(); return posts; },
	get tags() { ensureFresh(); return tags; },
	get lastModified() { ensureFresh(); return lastModified; },
	getPost: slug => { ensureFresh(); return postMap.get(slug); },
	getTag: slug => { ensureFresh(); return tagMap.get(slug); },
};
