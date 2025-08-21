const Joi = require('@hapi/joi')

   const alternativeDrugValidator = Joi.object({
        name: Joi.string().required(),
        scientificName:Joi.string().required(),
        strength: Joi.string().required(),//التركيز
        isAvailable:Joi.boolean().required(),
        alternativeTo: Joi.array().items(Joi.string().hex().length(24)).min(1),//لاي دوا اساسي هو بديل
        availableIn: Joi.array().items(Joi.string().hex().length(24)) // صيدليات متوفر فيها
    })

    module.exports = alternativeDrugValidator;