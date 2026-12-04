const express = require('express');
const httpVerifyCompany = require('./company.controller');

const companyRouter = express.Router();

companyRouter.get('/verify/:cui', httpVerifyCompany);

module.exports = companyRouter;
