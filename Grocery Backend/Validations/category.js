// Validations/category.js
const Joi = require("joi");

const categorySchema = Joi.object({
  name: Joi.string().required(),
  slug: Joi.string().required(),
  description: Joi.string().allow(""),
  image: Joi.string().allow(""),
  active: Joi.boolean(),
});

module.exports = categorySchema;