import { getCollection, type CollectionEntry } from 'astro:content';
import { findPhoto } from '../kit/photos';

export type Post = CollectionEntry<'blog'>;

// "npm run dev" and "npm run preview-posts" show drafts and posts that are still waiting for their day.
const showAll = import.meta.env.DEV || process.env.SHOW_ALL_POSTS === '1';
const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Denver' }).format(new Date());

export const day = (p: Post) => p.data.date.toISOString().slice(0, 10);

export async function getPosts(): Promise<Post[]> {
  const all = await getCollection('blog');
  for (const p of all) {
    if (/\u2014/.test([p.data.title, p.data.description, p.body].join(' '))) throw new Error(`Em dash in src/content/blog/${p.id}.md. Bridger doesn't use them.`);
  }
  return all.filter((p) => showAll || (!p.data.draft && day(p) <= today)).sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export const postHref = (p: Post) => `/blog/${p.id}/`;
export const postPhoto = (p: Post) => findPhoto(`blog-${p.id}`);
export const longDate = (d: Date) => d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
export const readTime = (p: Post) => `${Math.max(1, Math.round((p.body ?? '').split(/\s+/).length / 220))} min read`;
