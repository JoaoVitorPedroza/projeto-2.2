
const Joi = require('joi');

const signUpSchema = Joi.object({
  username: Joi.string().required(),
  avatar: Joi.string().required(),
});

module.exports = {
  signUpSchema,
};
