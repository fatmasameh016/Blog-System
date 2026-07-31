const Joi = require("joi");

exports.create = Joi.object({
  name: Joi.string().trim().required(),
  description: Joi.string().trim().allow("")
});

exports.update = Joi.object({
  name: Joi.string().trim(),
  description: Joi.string().trim().allow("")
}).min(1);

exports.member = Joi.object({ userId: Joi.string().hex().length(24).required() });
