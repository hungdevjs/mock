import * as services from '../services/stock.service.js';
import controllerCatcher from '../utils/controllerCatcher.js';

export const getAll = controllerCatcher(async (req, res) => {
  const data = await services.getAll(req.query);
  return res.status(200).send(data);
});

export const getById = controllerCatcher(async (req, res) => {
  const data = await services.getById(req.params.id);
  return res.status(200).send(data);
});

export const create = controllerCatcher(async (req, res) => {
  const data = await services.create(req.body);
  return res.status(201).send(data);
});

export const update = controllerCatcher(async (req, res) => {
  const data = await services.update(req.params.id, req.body);
  return res.status(200).send(data);
});

export const remove = controllerCatcher(async (req, res) => {
  await services.remove(req.params.id);
  return res.status(204).end();
});
