import { defineCollection, z } from 'astro:content';

/**
 * Blog content collection (Markdown).
 *
 * Localization model: each locale lives in its own file and is identified by
 * the `locale` field; en/tr variants share a stable `slug` so the detail route
 * can match the same article across languages. Adding a language = adding
 * localized `.md` files and extending the `locale` enum here.
 */
const blog = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    excerpt: z.string(),
    path: z.string(),
    locale: z.enum(['en', 'tr']),
    category: z.enum(['dental', 'eye', 'travel']),
    tags: z.array(z.string()).default([]),
    author: z.string().default('KSMileStudio'),
    publishedAt: z.coerce.date(),
    updatedAt: z.coerce.date().optional(),
    featured: z.boolean().default(false),
    /** Optional cover image path (leave empty to render the generative gradient cover). */
    image: z.string().optional(),
  }),
});

export const collections = { blog };
