import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Blog posts live in src/content/blog/ — one Markdown (.md) file per post.
// The file name becomes the address: my-post.md → /blog/my-post/
const blog = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    image: z.string().optional(),
    imageAlt: z.string().optional(),
    imagePosition: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog };

// A post goes live once its date has arrived (and it isn't a draft).
// Future-dated posts are built on the day by the scheduled deploy in .github/workflows/deploy.yml.
export const isPublished = ({ data }) => !data.draft && data.date.valueOf() <= Date.now();
