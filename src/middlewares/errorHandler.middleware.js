const errorHandler = (err, req, res, next) => {
  console.error(err);
  return res.status(500).send(err?.message || 'Internal error');
};

export default errorHandler;
