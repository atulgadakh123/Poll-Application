 const express = require('express');
 const routes = express.Router();
 const Auth = require('../middleware/AuthMiddleware');
const { vote } = require('../controller/VoteController');
 

 routes.post('/api/vote',Auth,vote);
 module.exports = routes;