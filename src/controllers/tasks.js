import * as service from '../services/tasks.js';
import { idSchema, createSchema, updateSchema, querySchema } from '../validators/task.js';

// Express 5 passes errors from async functions to the error handler
export const list = async (req, res) => res.json(await service.list(querySchema.parse(req.query)));
export const get = async (req, res) => res.json(await service.get(idSchema.parse(req.params.id)));
export const create = async (req, res) => res.status(201).json(await service.create(createSchema.parse(req.body)));
export const update = async (req, res) =>
  res.json(await service.update(idSchema.parse(req.params.id), updateSchema.parse(req.body)));
export const remove = async (req, res) => {
  await service.remove(idSchema.parse(req.params.id));
  res.status(204).end();
};
