 const express  =  require("express");
 const Auth  = require('../controller/AuthController');
  const routh  = express.Router();

  routh.post('/api/reg',Auth.register);
  routh.post('/api/log',Auth.login);

module.exports = routh;