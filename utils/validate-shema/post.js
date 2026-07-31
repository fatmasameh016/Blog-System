const Joi = require("joi");

exports.create = Joi.object({
  title: Joi.string().trim().required(),
  content: Joi.string().trim().required()
});

exports.update = Joi.object({
  title: Joi.string().trim(),
  content: Joi.string().trim()
}).min(1);
