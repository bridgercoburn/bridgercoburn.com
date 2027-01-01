// What every blog post needs at the top of its file. A missing or wrong line stops the build, so it can't go live.
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string().min(3).max(90),
    // One or two sentences. Shown in the list, on Google and when the link is shared.
    description: z.string().min(20).max(200),
    // The day it goes up (Denver). A later date waits by itself.
    date: z.coerce.date(),
    topic: z.string().optional(),
    // true keeps it off the site no matter the date.
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog };
