const Joi = require("joi");

exports.register = Joi.object({
  username: Joi.string().min(3).required(),
  email: Joi.string().email().required(),
  password: Joi.string().min(6).required()
});

exports.login = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().required()
});

exports.update = Joi.object({
  username: Joi.string().min(3),
  email: Joi.string().email(),
  password: Joi.string().min(6)
}).min(1);
