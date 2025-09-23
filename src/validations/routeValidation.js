const Joi = require("joi");

const routeSchema = Joi.object({
  startLocation: Joi.string().required(),
  endLocation: Joi.string().required(),
  distance: Joi.number().positive().required(),
  estimatedTime: Joi.string().required()
});

module.exports = { routeSchema };
