const express = require("express");

const { login, register } = require("../services/authControlls");
const {
  loginValiadeUser,
  registerValidate,
} = require("../utils/validator/authValidation");

const router = express.Router();

router.post("/register", registerValidate, register);
router.post("/login", loginValiadeUser, login);

module.exports = router;
