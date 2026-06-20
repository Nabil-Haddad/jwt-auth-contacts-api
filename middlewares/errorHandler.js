const {constants} = require('../Constants');


const errorHandler = (err, req, res, next) => {
  const statusCode = res.statusCode ? res.statusCode : 500;
  const response = (title) => ({
    title,
    message: err.message,
    ...(process.env.NODE_ENV === "development" && { stackTrace: err.stack }),
  });
  switch (statusCode) {
    case constants.VALIDATION_ERROR:
      res.json(response("Validation failed"));
      break;
    case constants.NOT_FOUND:
      res.json(response("Not found"));
      break;
    case constants.FORBIDDEN:
      res.json(response("Access denied"));
      break;
    case constants.UNAUTHORIZED:
      res.json(response("Unauthorized"));
      break;
    case constants.SERVER_ERROR:
      res.json(response("Server error"));
      break;
    default:
      console.log("No error, all good");
      break;
  }
};

module.exports = errorHandler;
