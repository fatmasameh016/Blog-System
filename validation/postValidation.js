const Joi = require("joi");

const postValidation = (data)=>{

    const schema = Joi.object({

        title: Joi.string().required(),

        content: Joi.string().required(),

        group: Joi.string()

    });

    return schema.validate(data);

}

module.exports = postValidation;