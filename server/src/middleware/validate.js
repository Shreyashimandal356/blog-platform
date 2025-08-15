export const validateBody =
  (schema) =>
  (req, _res, next) => {
    try {
      req.validated = schema.parse(req.body);
      next();
    } catch (err) {
      err.status = 400;
      next(err);
    }
  };
