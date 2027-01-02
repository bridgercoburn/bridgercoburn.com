// /blog/<file name>.jpg, the link preview picture for each post.
import type { APIRoute } from 'astro';
import { getPosts, type Post } from '../../lib/posts';
import { shareCard } from '../../lib/share-card';

export async function getStaticPaths() {
  return (await getPosts()).map((post) => ({ params: { slug: post.id }, props: { post } }));
}

export const GET: APIRoute = async ({ props }) =>
  new Response(new Uint8Array(await shareCard((props as { post: Post }).post)), { headers: { 'Content-Type': 'image/jpeg' } });
