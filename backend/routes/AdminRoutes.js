const express =require("express");
const routes = express.Router();
const Auth = require('../middleware/AuthMiddleware')
const { poll, getPoll } = require("../controller/AdminController");

  routes.post('/api/poll',Auth,poll);
  routes.get('/api/poll',Auth,getPoll);
  module.exports = routes;