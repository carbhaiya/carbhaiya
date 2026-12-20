import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    category: z.enum(['Car News', 'Upcoming Cars', 'Electric Cars', 'Buying Guide', 'Car Tips']),
    tags: z.array(z.string()).default([]),
    image: z.string().default('/images/default-cover.jpg'),
    imageAlt: z.string().default('Car Bhaiya car guide'),
    author: z.string().default('Car Bhaiya Editorial Team'),
    draft: z.boolean().default(false),
    featured: z.boolean().default(false),
  }),
});

export const collections = { blog };
