// validations/popularProductValidation.js
const Joi = require("joi");
const mongoose = require("mongoose");

// Custom ObjectId validation
const objectIdValidation = (value, helpers) => {
  if (!mongoose.Types.ObjectId.isValid(value)) {
    return helpers.error("any.invalid");
  }
  return value;
};

// Single schema for create & update
const popularProductSchema = Joi.object({
  product: Joi.string().required().custom(objectIdValidation, "ObjectId Validation"),
  active: Joi.boolean().optional(), // optional for updates
});

module.exports = popularProductSchema;