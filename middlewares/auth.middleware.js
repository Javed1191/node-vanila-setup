// Load environment variables from .env file
require("dotenv").config();

const jwt = require("jsonwebtoken");
const { c_error } = require("../startup/customResponse");
const { TokenExpiredError } = jwt;

const catchError = (err, res) => {
  if (err instanceof TokenExpiredError) {
    return res
      .status(401)
      .json(c_error("Unauthorized! Access Token was expired!", res.statusCode));
  }

  return res.status(401).json(c_error("Unauthorized!", res.statusCode));
};

/* module.exports = function auth(req, res, next) {
  const token = req.header("x-auth-token");
  if (!token) return res.status(401).json(c_error("Access denied. No token provided", res.statusCode));

  jwt.verify(token, process.env.JWT_TOKEN_KEY, (err, decoded) => {
    if (err) {
      return catchError(err, res);
    }
    req.user = decoded;
    next();
  });
}; */

module.exports = function auth(req, res, next) {
  const authHeader = req.header("Authorization");

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res
      .status(401)
      .json(c_error("Access denied. No Bearer token provided", res.statusCode));
  }
  const token = authHeader.split(" ")[1];
  jwt.verify(token, process.env.JWT_TOKEN_KEY, (err, decoded) => {
    if (err) {
      return catchError(err, res);
    }
    req.user = decoded;
    next();
  });
};
