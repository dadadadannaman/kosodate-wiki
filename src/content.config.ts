import { defineCollection } from 'astro:content';
import { docsLoader } from '@astrojs/starlight/loaders';
import { docsSchema } from '@astrojs/starlight/schema';
import { z } from 'astro/zod';

export const collections = {
	docs: defineCollection({
		loader: docsLoader(),
		schema: docsSchema({
			extend: z.object({
				updated: z.coerce.date().optional(),
				age_min_months: z.number().int().min(0).optional(),
				age_max_months: z.number().int().min(0).optional(),
			}),
		}),
	}),
};
