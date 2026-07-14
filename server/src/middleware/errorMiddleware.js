export const errorHandler = (error, _req, res, _next) => {
  let statusCode = error.statusCode || 500;
  let message = error.message || 'Internal server error';
  if (error.name === 'CastError') { statusCode = 400; message = 'Invalid resource identifier'; }
  if (error.code === 11000) { statusCode = 409; message = 'A record with this value already exists'; }
  if (error.name === 'ValidationError') { statusCode = 422; message = 'Validation failed'; }
  const body = { success: false, message, errors: error.errors || [] };
  if (process.env.NODE_ENV === 'development' && statusCode === 500) body.stack = error.stack;
  res.status(statusCode).json(body);
};
