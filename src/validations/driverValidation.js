const Joi = require("joi");

const driverSchema = Joi.object({
  name: Joi.string().min(3).required(),
  licenseType: Joi.string().valid("A", "B", "C").required(),
  availability: Joi.boolean().default(true),
});

module.exports = { driverSchema };
