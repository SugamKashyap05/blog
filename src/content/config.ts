import { defineCollection, z } from 'astro:content';

const blogCollection = defineCollection({
    type: 'content',
    schema: z.object({
        title: z.string(),
        description: z.string(),
        pubDate: z.date(),
        updatedDate: z.date().optional(),
        author: z.string().default('AI Editor'),
        image: z.object({
            url: z.string(),
            alt: z.string(),
            credit: z.string().optional()
        }).optional(),
        tags: z.array(z.string()),
        category: z.string(),
        draft: z.boolean().default(false),
        relatedPosts: z.array(z.string()).optional(), // slugs of related posts
        affiliateParams: z.object({
            product: z.string(),
            context: z.string()
        }).optional()
    })
});

export const collections = {
    'blog': blogCollection,
};
