import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { docsLoader } from '@astrojs/starlight/loaders';
import { docsSchema } from '@astrojs/starlight/schema';

const problem = z.object({
  title: z.string(),
  platform: z.enum(['leetcode', 'hackerrank']),
  url: z.url(),
  difficulty: z.enum(['easy', 'medium', 'hard']),
  note: z.string().optional(),
  verified: z.boolean().default(false),
});

const lesson = z.object({
  id: z.string().regex(/^f\d-\d{2}$/, 'format id: f<fase>-<nn>, mis. f1-04'),
  phase: z.number().int().min(0).max(9),
  level: z.enum(['dasar', 'menengah', 'lanjut']),
  minutes: z.number().int().positive(),
  prereq: z.array(z.string()).default([]),
  tags: z.array(z.string()).default([]),
});

export const lessonSchema = lesson;
export const problemSchema = problem;

export const collections = {
  docs: defineCollection({
    loader: docsLoader(),
    schema: docsSchema({
      extend: z.object({
        lesson: lesson.optional(),
        signals: z.array(z.string()).default([]),
        problems: z.array(problem).default([]),
      }),
    }),
  }),
};
