
const service = require('../services/paymentService');
const createHandler = require('./baseHandler');

module.exports = createHandler(service);
