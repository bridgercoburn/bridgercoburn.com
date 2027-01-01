// npm run post -- "The title"
// Makes src/content/blog/<the-title>.md, dated the next Tuesday or Friday that has no post yet.
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';

const dir = 'src/content/blog';
const title = process.argv.slice(2).join(' ').trim();
if (!title) {
  console.error('Give it a title: npm run post -- "The quiet account"');
  process.exit(1);
}
const slug = title.toLowerCase().replace(/['’]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const file = `${dir}/${slug}.md`;
if (existsSync(file)) {
  console.error(`${file} already exists.`);
  process.exit(1);
}
const taken = new Set((existsSync(dir) ? readdirSync(dir) : []).filter((f) => f.endsWith('.md')).map((f) => readFileSync(`${dir}/${f}`, 'utf8').match(/^date:\s*["']?(\d{4}-\d\d-\d\d)/m)?.[1]));
const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Denver' }).format(new Date());
const d = new Date(`${today}T00:00:00Z`);
do d.setUTCDate(d.getUTCDate() + 1);
while (![2, 5].includes(d.getUTCDay()) || taken.has(d.toISOString().slice(0, 10)));
const date = d.toISOString().slice(0, 10);

writeFileSync(file, `---
title: ${JSON.stringify(title)}
description: ""
date: ${date}
topic: Customer success
draft: true
---

`);
console.log(`${file} is set for ${date}. Write it, fill in the description, and take out the draft line after Bridger's yes.`);
