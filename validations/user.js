const Joi = require('@hapi/joi')

const loginSchema = Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string()
        .pattern(new RegExp('^(?=.*\\d)(?=.*[a-z])(?=.*[A-Z])[0-9a-zA-Z]{8,}$'))
        .message('Password must be >= 8 digits and contains lower, upper and number digits')
        .required()
})

module.exports ={
   loginSchema
}
