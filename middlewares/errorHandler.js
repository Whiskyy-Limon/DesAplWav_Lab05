function notFound(req, res, next) {
  const error = new Error(`Ruta no encontrada - ${req.originalUrl}`);
  error.status = 404;
  next(error);
}

function errorHandler(err, req, res, next) {
  const status = err.status || 500;
  res.status(status).json({
    error: true,
    message: err.message || "Error interno del servidor"
  });
}

module.exports = { errorHandler, notFound };
