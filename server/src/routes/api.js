const express = require('express');
const companyRouter = require('./company/company.router');

const api = express.Router();

api.use('/company', companyRouter);

module.exports = api;
