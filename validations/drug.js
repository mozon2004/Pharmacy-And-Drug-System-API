const Joi = require('@hapi/joi')

   const drugValidator = Joi.object({
        name: Joi.string().required(),
        scientificName:Joi.string().required(),
        strength: Joi.string().required(),//التركيز
        isAvailable:Joi.boolean().required()
    })

    module.exports = drugValidator;