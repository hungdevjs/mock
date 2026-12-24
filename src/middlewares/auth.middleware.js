import { decodeToken } from '../utils/auth.js';

const auth = async (req, res, next) => {
  try {
    const authorization = req.headers['authorization'];
    if (!authorization) throw new Error('Bad credential');

    const token = authorization.slice(7);
    if (!token) throw new Error('Bad credential');

    const decodedData = decodeToken(token);
    req.user = decodedData;

    next();
  } catch (err) {
    console.error(err);
    return res.status(401).send(err.message);
  }
};

export default auth;
