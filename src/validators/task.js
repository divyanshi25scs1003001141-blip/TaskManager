import { z } from 'zod';
const status = z.enum(['TODO', 'IN_PROGRESS', 'COMPLETED']);
const priority = z.enum(['LOW', 'MEDIUM', 'HIGH']);
const fields = {
  title: z.string().trim().min(1, 'Title is required').max(120),
  description: z.string().max(2000).nullable().optional(),
  status: status.optional(),
  priority: priority.optional(),
  dueDate: z.string().date().transform((d) => new Date(d)).nullable().optional(),
};
export const createSchema = z.object(fields);
export const updateSchema = createSchema.partial();
export const idSchema = z.coerce.number().int().positive().max(2147483647);
export const querySchema = z.object({ search: z.string().optional(), status: status.optional(), priority: priority.optional() });
