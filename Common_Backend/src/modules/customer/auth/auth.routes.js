const express = require("express");

const { registerCustomer, loginCustomer } = require("./auth.controller");
const { validateRegister, validateLogin } = require("./auth.validation");

const customerAuthRoutes = express.Router();

customerAuthRoutes.post("/api/registerCustomer", validateRegister, registerCustomer);
customerAuthRoutes.post("/api/loginCustomer", validateLogin, loginCustomer);

module.exports = customerAuthRoutes;
