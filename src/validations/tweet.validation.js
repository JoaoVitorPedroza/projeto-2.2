
const Joi = require('joi');

const postTweetSchema = Joi.object({
  username: Joi.string().required(),
  tweet: Joi.string().required(),
});

module.exports = {
  postTweetSchema,
};