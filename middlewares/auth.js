const createError = require('http-errors');
const { readFileSync } = require('fs');
const jwt = require('jsonwebtoken');

module.exports = (req, res, next) => {
  const authHeader = req.get('Authorization');

  if (!authHeader) {
    return next(createError(401, 'Authorization header missing'));
  }

  const token = authHeader?.split(' ')[1];
  const secret = readFileSync('./configurations/private.key');

  try {
    const decoded = jwt.verify(token, secret);

    req._user_id = decoded._id; // احفظ المستخدم بالريكويست
    next();
  } catch (err) {
    return next(createError(401, 'Invalid or expired token'));
  }
};

