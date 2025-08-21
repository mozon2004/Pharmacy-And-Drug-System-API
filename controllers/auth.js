const { User } = require('../models');
const createError = require('http-errors');
const jwt = require('jsonwebtoken');
const { readFileSync } = require('fs');
const { returnJson } = require('../my_modules/json_response');

const login = (req, res, next) => {
  User.login(req.body)
    .then(result => {
      if (!result.status) {
        return next(createError(401, result.message));
      }

      const secretKey = readFileSync('./configurations/private.key');

      const token = jwt.sign( { _id: result.data._id },   secretKey,   { expiresIn: '3h' } );

      return returnJson(res, 200, true, 'Logged in successfully', { token });
    })
    .catch(err => {
      next(createError(err.statusCode || 500, 'Login failed'));
    });
};

const logout = (req, res, next) => {
  const authHeader = req.get('Authorization');
  const token = authHeader?.split(' ')[1];

  if (!token) {
    return next(createError(401, 'Token is missing'));
  }

  return returnJson(res, 200, true, 'Logged out successfully', null);
};

module.exports = {  login,  logout };

