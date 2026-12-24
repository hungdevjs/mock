import * as services from '../services/auth.service.js';
import controllerCatcher from '../utils/controllerCatcher.js';

export const login = controllerCatcher(async (req, res) => {
  const data = await services.login(req.body);
  return res.status(200).send(data);
});

export const getMe = controllerCatcher(async (req, res) => {
  const data = await services.getMe(req.user);
  return res.status(200).send(data);
});
