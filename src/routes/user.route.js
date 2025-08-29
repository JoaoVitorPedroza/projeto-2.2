
const express = require('express');
const router = express.Router();
const userController = require('../controllers/user.controller');

// Rotas pro usuario
router.post('/sign-up', userController.signUp);
router.post('/tweets', userController.postTweet);
router.get('/tweets', userController.getTweets);

// Rotas para edicao e delecao de twwwets
router.put('/tweets/:id', userController.editTweet);
router.delete('/tweets/:id', userController.deleteTweet);

module.exports = router;