const Joi = require("joi");

const groupValidation=(data)=>{

    const schema=Joi.object({

        name:Joi.string().required(),

        description:Joi.string().required()

    });

    return schema.validate(data);

}

module.exports=groupValidation;