// Prints the posts whose day has come but that the live site doesn't have yet. Used by .github/workflows/publish-posts.yml.
import { existsSync, readdirSync, readFileSync } from 'node:fs';

const dir = 'src/content/blog';
const site = process.env.SITE ?? 'https://bridgercoburn.com';
const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Denver' }).format(new Date());

for (const f of existsSync(dir) ? readdirSync(dir).filter((f) => f.endsWith('.md')) : []) {
  const head = readFileSync(`${dir}/${f}`, 'utf8').split(/^---$/m)[1] ?? '';
  const date = head.match(/^date:\s*["']?(\d{4}-\d\d-\d\d)/m)?.[1];
  if (!date || date > today || /^draft:\s*true/m.test(head)) continue;
  const slug = f.slice(0, -3);
  const { status } = await fetch(`${site}/blog/${slug}/`, { redirect: 'manual' });
  if (status === 404) console.log(slug);
  else if (status !== 200) throw new Error(`${site}/blog/${slug}/ answered ${status}`);
}
