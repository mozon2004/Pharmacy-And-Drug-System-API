   const Joi = require('@hapi/joi')

   const pharmacyValidator = Joi.object({
        name: Joi.string().required(),
        address:Joi.string().required(),
        phone:Joi.string().max(10).required(),
    })

    module.exports = pharmacyValidator;
