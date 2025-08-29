
const Joi = require('joi');
const User = require('../models/user.model');
const Tweet = require('../models/tweet.model');
const { signUpSchema } = require('../validations/user.validation');
const { postTweetSchema } = require('../validations/tweet.validation');

exports.signUp = async (req, res) => {
  try {

    const { error } = signUpSchema.validate(req.body);
    if (error) {
      return res.status(422).send({ message: error.details[0].message });
    }


    const { username, avatar } = req.body;


    const newUser = new User({ username, avatar });
    await newUser.save();

    res.status(201).send({ message: 'Usuário cadastrado com sucesso!' });

  } catch (err) {
    console.error(err);
    if (err.code === 11000) {
      return res.status(409).send({ message: 'Esse username já existe.' });
    }
    res.status(500).send({ message: 'Erro interno do servidor.' });
  }
};
exports.postTweet = async (req, res) => {
  try {

    const { error } = postTweetSchema.validate(req.body);
    if (error) {
      return res.status(422).send({ message: error.details[0].message });
    }


    const { username, tweet } = req.body;
    const userExists = await User.findOne({ username });
    if (!userExists) {
      return res.status(401).send({ message: 'Usuário não autorizado!' });
    }


    const newTweet = new Tweet({ username, tweet });
    await newTweet.save();


    res.status(201).send({ message: 'Tweet publicado com sucesso!' });

  } catch (err) {
    console.error(err);
    res.status(500).send({ message: 'Erro interno do servidor.' });
  }
};
exports.getTweets = async (req, res) => {
  try {

    const tweets = await Tweet.find();
    const users = await User.find();


    const tweetsWithAvatars = tweets.map(tweet => {
      const user = users.find(u => u.username === tweet.username);
      return {
        _id: tweet._id,
        username: tweet.username,
        tweet: tweet.tweet,
        avatar: user ? user.avatar : 'https://www.gravatar.com/avatar/?d=retro',
      };
    });


    const sortedTweets = tweetsWithAvatars.sort((a, b) => b._id.getTimestamp() - a._id.getTimestamp());


    res.status(200).send(sortedTweets);

  } catch (err) {
    console.error(err);
    res.status(500).send({ message: 'Erro interno do servidor.' });
  }
};
exports.editTweet = async (req, res) => {
  try {
    const { id } = req.params;
    const { error } = postTweetSchema.validate(req.body);

    if (error) {
      return res.status(422).send({ message: error.details[0].message });
    }

    const { username, tweet } = req.body;
    const updatedTweet = await Tweet.findById(id);

    if (!updatedTweet) {
      return res.status(404).send({ message: 'Tweet não encontrado!' });
    }

    
    if (updatedTweet.username !== username) {
      return res.status(401).send({ message: 'Você não pode editar este tweet!' });
    }

    updatedTweet.tweet = tweet;
    await updatedTweet.save();

    res.status(204).send();

  } catch (err) {
    console.error(err);
    res.status(500).send({ message: 'Erro interno do servidor.' });
  }
};

exports.deleteTweet = async (req, res) => {
  try {
    const { id } = req.params;
    const tweet = await Tweet.findByIdAndDelete(id);

    if (!tweet) {
      return res.status(404).send({ message: 'Tweet não encontrado!' });
    }

    res.status(204).send();

  } catch (err) {
    console.error(err);
    res.status(500).send({ message: 'Erro interno do servidor.' });
  }
};