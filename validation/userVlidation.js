const Joi = require("joi");

const userValidation = (data) => {

    const schema = Joi.object({

        username: Joi.string()
            .min(3)
            .required(),

        email: Joi.string()
            .email()
            .required(),

        password: Joi.string()
            .min(6)
            .required(),

        role: Joi.string()
            .valid("user","admin","super-admin")

    });

    return schema.validate(data);

};

module.exports = userValidation;