import { ZodError } from 'zod';
export function errorHandler(err, req, res, next) {
  if (err instanceof ZodError)
    return res.status(400).json({ error: err.issues.map((i) => `${i.path.join('.') || 'id'}: ${i.message}`).join(', ') });
  if (err.code === 'P2025') return res.status(404).json({ error: 'Task not found' });
  if (err.type === 'entity.parse.failed') return res.status(400).json({ error: 'Invalid JSON' });
  console.error(err);
  res.status(500).json({ error: 'Server error' });
}
