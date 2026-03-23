const Joi = require("joi");

const productValidation = (data) => {
  const schema = Joi.object({
    name: Joi.string().trim().required(),
    category: Joi.string().required(),
    price: Joi.number().required(),
    mrp: Joi.number().required(),
    stock: Joi.number().required(),
    description: Joi.string().required(),
    image: Joi.string().allow(""),
    featured: Joi.boolean(),
    active: Joi.boolean(),
  });

  return schema.validate(data, { abortEarly: false });
};

module.exports = productValidation;