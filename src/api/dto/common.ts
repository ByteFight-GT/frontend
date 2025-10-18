// src/lib/dto/common.ts
import { z } from 'zod';

const IsoLikeLocalDateTime = z
  .string()
  .regex(
    /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d{1,9})?(?:Z|[+-]\d{2}:\d{2})?$/,
    'creationDateTime must be an ISO-like date-time string'
  );

export const PlayerDTO = z
  .object({
    id: z.number().int().nonnegative(),              // Java Long -> JSON number
    name: z.string().min(1),
    email: z.string().email(),
    teamId: z.number().int().nonnegative().nullable().optional(),
    hasTeam: z.boolean(),
    badges: z.array(z.string()).nullish().default([]),
    creationDateTime: IsoLikeLocalDateTime,
  });

export type PlayerDTO = z.infer<typeof PlayerDTO>;
