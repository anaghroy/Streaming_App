const Joi = require("joi");

const movieValidation = Joi.object({
  title: Joi.string().required(),
  poster: Joi.string().uri().required(),
  description: Joi.string().required(),
  releaseDate: Joi.date().required(),
  trailer: Joi.string().uri().required(),
  genre: Joi.string().required(),
  category: Joi.string().required(),
});

module.exports = movieValidation;